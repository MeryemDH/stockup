/* -------------------------------------------------------------------------- */
/*                         OTP Delivery Provider API                          */
/* -------------------------------------------------------------------------- */

export type OtpDeliveryContext = {
  channel?: string;
};

export interface OtpDeliveryProvider {
  sendOtp(
    phoneNumber: string,
    code: string,
    context?: OtpDeliveryContext,
  ): Promise<void>;
}
