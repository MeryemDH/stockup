/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import {
  Controller,
  Post,
  Body,
  Res,
  UseGuards,
  Get,
  Req,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignUpBodyDto } from './dto/requests/sign-up.dto';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { SignUpResponseDto } from './dto/responses/sign-up.dto';
import { SwaggerResponse } from 'src/common/decorators/swagger-response.decorator';
import { AUTH_ROUTE } from 'src/utils/constants/routes/auth.constant';
import { SignInResponseDto } from './dto/responses/sign-in.dto';
import { ApiBody } from '@nestjs/swagger';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { LocalAuthGuard } from 'src/common/guards/local-auth.guard';
import { SignInBodyDto } from './dto/requests/sign-in.dto';
import type { Response, Request } from 'express';
import type { JwtRefreshPayload, SafeUser } from './types';
import { RefreshTokenGuard } from 'src/common/guards/refresh-token.guard';
import { RefreshTokensResponseDto } from './dto/responses/refresh-tokens.dto';
import { GetMeResponseDto } from './dto/responses/me.dto';
import { SignOutResponseDto } from './dto/responses/sign-out.dto';
import { Public } from 'src/common/decorators/public.decorator';
import { ForgotPasswordBodyDto } from './dto/requests/forgot-password.dto';
import { ForgotPasswordResponseDto } from './dto/responses/forgot-password.dto';
import { ResetPasswordBodyDto } from './dto/requests/reset-password.dto';
import { ResetPasswordResponseDto } from './dto/responses/reset-password';
/* -------------------------------------------------------------------------- */
/*                                 Auth Controller                            */
/* -------------------------------------------------------------------------- */
@Controller(AUTH_ROUTE.BASE)
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  /*************************************signUp***********************************/
  @Post(AUTH_ROUTE.SIGN_UP.path)
  @Public()
  @ResponseMessage(AUTH_ROUTE.SIGN_UP.responseMessage)
  @SwaggerResponse({ ...AUTH_ROUTE.SIGN_UP, type: SignUpResponseDto })
  /**
   * Signs up a user with the provided signup information.
   * @param signUpBodyDto - Signup request body.
   * @returns A Promise with a SignUpResponseDto containing user information.
   * @throws AppException if the email is already used.
   */
  signUp(@Body() signUpBodyDto: SignUpBodyDto): Promise<SignUpResponseDto> {
    return this.authService.signUp(signUpBodyDto);
  }

  /*************************************signIn***********************************/
  @Post(AUTH_ROUTE.SIGN_IN.path)
  @Public()
  @UseGuards(LocalAuthGuard)
  @ResponseMessage(AUTH_ROUTE.SIGN_IN.responseMessage)
  @ApiBody({ type: SignInBodyDto })
  @SwaggerResponse({
    ...AUTH_ROUTE.SIGN_IN,
    type: SignInResponseDto,
  })
  /**
   * Signs in a user and returns an access token along with
   * user information and a refresh token.
   *
   * @param user - SafeUser object containing user information
   * @param res - Express Response object to set cookies
   * @returns Promise with SignInResponseDto containing access token and user information
   */
  async signIn(
    @CurrentUser() user: SafeUser,
    @Res({ passthrough: true })
    res: Response,
  ): Promise<SignInResponseDto> {
    return this.authService.signIn(user, res);
  }

  /*************************************refreshTokens***********************************/
  @Public()
  @Post(AUTH_ROUTE.REFRESH_TOKENS.path)
  @UseGuards(RefreshTokenGuard)
  @ResponseMessage(AUTH_ROUTE.REFRESH_TOKENS.responseMessage)
  @SwaggerResponse({
    ...AUTH_ROUTE.REFRESH_TOKENS,
    type: RefreshTokensResponseDto,
  })
  async refreshTokens(
    @CurrentUser() JwtRefreshPayload: JwtRefreshPayload,
    @Res({ passthrough: true }) res: Response,
  ): Promise<RefreshTokensResponseDto> {
    return this.authService.refreshTokens(JwtRefreshPayload, res);
  }

  /*************************************getMe***********************************/
  @Get(AUTH_ROUTE.ME.path)
  @ResponseMessage(AUTH_ROUTE.ME.responseMessage)
  @SwaggerResponse({
    ...AUTH_ROUTE.ME,
    type: GetMeResponseDto,
  })
  /**
   * Get the current authenticated user's profile information.
   * @param user - SafeUser object containing user information
   * @returns Promise with user profile information
   */
  getMe(@CurrentUser() user: SafeUser): Promise<GetMeResponseDto> {
    return this.authService.getMe(user);
  }

  /*************************************signOut***********************************/
  @Post(AUTH_ROUTE.SIGN_OUT.path)
  @ResponseMessage(AUTH_ROUTE.SIGN_OUT.responseMessage)
  @SwaggerResponse({
    ...AUTH_ROUTE.SIGN_OUT,
    type: SignOutResponseDto,
  })
  async signOut(
    @CurrentUser() user: SafeUser,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ): Promise<SignOutResponseDto> {
    const refreshToken = req.cookies?.[AUTH_ROUTE.AUTH_COOKIES.REFRESH_TOKEN];
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    return this.authService.signOut(refreshToken, res);
  }

  /*************************************forgotPassword***********************************/

  @Post(AUTH_ROUTE.FORGOT_PASSWORD.path)
  @Public()
  @ResponseMessage(AUTH_ROUTE.FORGOT_PASSWORD.responseMessage)
  @SwaggerResponse({
    ...AUTH_ROUTE.FORGOT_PASSWORD,
    type: ForgotPasswordResponseDto,
  })
  forgotPassword(
    @Body() forgotPasswordBodyDto: ForgotPasswordBodyDto,
  ): Promise<ForgotPasswordResponseDto> {
    return this.authService.forgotPassword(forgotPasswordBodyDto);
  }

  /*************************************resetPassword***********************************/
  @Post(AUTH_ROUTE.RESET_PASSWORD.path)
  @Public()
  @ResponseMessage(AUTH_ROUTE.RESET_PASSWORD.responseMessage)
  @SwaggerResponse({
    ...AUTH_ROUTE.RESET_PASSWORD,
    type: ResetPasswordResponseDto,
  })
  resetPassword(
    @Body() resetPasswordBodyDto: ResetPasswordBodyDto,
  ): Promise<ResetPasswordResponseDto> {
    return this.authService.resetPassword(resetPasswordBodyDto);
  }
}
