/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Injectable } from '@nestjs/common';
import { Observable, Subject } from 'rxjs';
import { MessageEvent } from '@nestjs/common';
import { randomUUID } from 'crypto';

/* -------------------------------------------------------------------------- */
/*                              SSE Provider                                  */
/* -------------------------------------------------------------------------- */

@Injectable()
export class SseProvider {
  // Map<userId, Map<connectionId, Subject>>
  private readonly connections = new Map<
    string,
    Map<string, Subject<MessageEvent>>
  >();

  /**
   * Opens a new SSE stream for the given user.
   * Supports multiple concurrent connections (multiple browser tabs).
   * Cleans up automatically on disconnect.
   */
  connect(userId: string): Observable<MessageEvent> {
    const connectionId = randomUUID();

    if (!this.connections.has(userId)) {
      this.connections.set(userId, new Map());
    }

    const subject = new Subject<MessageEvent>();
    this.connections.get(userId)!.set(connectionId, subject);

    return new Observable((subscriber) => {
      const sub = subject.subscribe(subscriber);

      return () => {
        sub.unsubscribe();
        subject.complete();
        this.connections.get(userId)?.delete(connectionId);
        if (this.connections.get(userId)?.size === 0) {
          this.connections.delete(userId);
        }
      };
    });
  }

  /** Push a notification to all active SSE connections for a user. */
  emit(userId: string, data: unknown): void {
    const userConnections = this.connections.get(userId);
    if (!userConnections) return;

    const event = { data } as MessageEvent;
    for (const subject of userConnections.values()) {
      subject.next(event);
    }
  }

  isConnected(userId: string): boolean {
    return (this.connections.get(userId)?.size ?? 0) > 0;
  }
}
