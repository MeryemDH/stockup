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
  Patch,
} from '@nestjs/common';
import { BackOfficeAuthService } from './backoffice-auth.service';
import { SignUpBodyDto } from './dto/requests/sign-up.dto';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { SignUpResponseDto } from './dto/responses/sign-up.dto';
import { SwaggerResponse } from 'src/common/decorators/swagger-response.decorator';
import { AUTH_ROUTE } from 'src/features/auth/constants/auth.routes';
import { SignInResponseDto } from './dto/responses/sign-in.dto';
import { ApiBody } from '@nestjs/swagger';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { LocalAuthGuard } from 'src/common/guards/local-auth.guard';
import { SignInBodyDto } from './dto/requests/sign-in.dto';
import type { Response, Request } from 'express';
import type { JwtRefreshPayload, MobileUser, SafeUser } from './types';
import { RefreshTokenGuard } from 'src/common/guards/refresh-token.guard';
import { RefreshTokensResponseDto } from './dto/responses/refresh-tokens.dto';
import { GetMeResponseDto } from './dto/responses/me.dto';
import { SignOutResponseDto } from './dto/responses/sign-out.dto';
import { Public } from 'src/common/decorators/public.decorator';
import { ForgotPasswordBodyDto } from './dto/requests/forgot-password.dto';
import { ForgotPasswordResponseDto } from './dto/responses/forgot-password.dto';
import { ResetPasswordBodyDto } from './dto/requests/reset-password.dto';
import { ResetPasswordResponseDto } from './dto/responses/reset-password';
import { VerifyPinBodyDto } from './dto/requests/verify-pin.dto';
import { VerifyPinResponseDto } from './dto/responses/verify-pin.dto';
import { ResendPinBodyDto } from './dto/requests/resend-pin.dto';
import { ResendPinResponseDto } from './dto/responses/resend-pin.dto';
import { Roles } from 'src/common/decorators/roles.decorator';
import { Role } from 'src/utils/enums';
import { MobileAuthService } from './mobile-auth.service';
import { MobileSignInResponseDto } from './dto/responses/sign-in-mobile.dto';
import { MobileLocalGuard } from 'src/common/guards/mobile-local-auth.guard';
import { MobileSignInBodyDto } from './dto/requests/sign-in-mobile.dto';
import { MobileRefreshTokenGuard } from 'src/common/guards/mobile-refresh-token.guard';
import { MobileSignOutDto } from './dto/requests/sign-out-mobile.dto';
import { MobileForgotPasswordDto } from './dto/requests/forget-password-mobile.dto';
import { MobileForgotPasswordResponseDto } from './dto/responses/forgot-password-mobile.dto';
import { MobileResetPasswordDto } from './dto/requests/reset-password-mobile.dto';
import { CompleteProfileBodyDto } from './dto/requests/complete-profile.dto';
/* -------------------------------------------------------------------------- */
/*                                 Auth Controller                            */
/* -------------------------------------------------------------------------- */
@Controller(AUTH_ROUTE.BASE)
export class AuthController {
  constructor(
    private readonly BackOfficeAuthService: BackOfficeAuthService,
    private readonly MobileAuthService: MobileAuthService,
  ) {}
  /*=============================================================================*/
  /*                              Dashboard Routes                               */
  /*=============================================================================*/

  /*************************************SignIn***********************************/
  @Post(AUTH_ROUTE.SIGN_IN.dashboardPath)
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
    return this.BackOfficeAuthService.signIn(user, res);
  }

  /*******************************refreshTokens***********************************/
  @Public()
  @Post(AUTH_ROUTE.REFRESH_TOKENS.dashboardPath)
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
    return this.BackOfficeAuthService.refreshTokens(JwtRefreshPayload, res);
  }

  /*************************************signOut***********************************/
  @Post(AUTH_ROUTE.SIGN_OUT.dashboardPath)
  @ResponseMessage(AUTH_ROUTE.SIGN_OUT.responseMessage)
  @SwaggerResponse({
    ...AUTH_ROUTE.SIGN_OUT,
    type: SignOutResponseDto,
  })
  async signOut(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ): Promise<SignOutResponseDto> {
    const refreshToken = req.cookies?.[AUTH_ROUTE.AUTH_COOKIES.REFRESH_TOKEN];
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    return this.BackOfficeAuthService.signOut(refreshToken, res);
  }

  /*********************************forgotPassword*********************************/

  @Post(AUTH_ROUTE.FORGOT_PASSWORD.dashboardPath)
  @Public()
  @ResponseMessage(AUTH_ROUTE.FORGOT_PASSWORD.responseMessage)
  @SwaggerResponse({
    ...AUTH_ROUTE.FORGOT_PASSWORD,
    type: ForgotPasswordResponseDto,
  })
  forgotPassword(
    @Body() forgotPasswordBodyDto: ForgotPasswordBodyDto,
  ): Promise<ForgotPasswordResponseDto> {
    return this.BackOfficeAuthService.forgotPassword(forgotPasswordBodyDto);
  }

  /********************************resetPassword***********************************/
  @Post(AUTH_ROUTE.RESET_PASSWORD.dashboardPath)
  @Public()
  @ResponseMessage(AUTH_ROUTE.RESET_PASSWORD.responseMessage)
  @SwaggerResponse({
    ...AUTH_ROUTE.RESET_PASSWORD,
    type: ResetPasswordResponseDto,
  })
  resetPassword(
    @Body() resetPasswordBodyDto: ResetPasswordBodyDto,
  ): Promise<ResetPasswordResponseDto> {
    return this.BackOfficeAuthService.resetPassword(resetPasswordBodyDto);
  }

  /*=============================================================================*/
  /*                              Mobile Routes                                  */
  /*=============================================================================*/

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
    return this.MobileAuthService.signUp(signUpBodyDto);
  }
  /*************************************verifyPin***********************************/
  @Post(AUTH_ROUTE.VERIFY_PIN.signUpPath)
  @Public()
  @ResponseMessage(AUTH_ROUTE.VERIFY_PIN.responseMessage)
  @SwaggerResponse({
    ...AUTH_ROUTE.VERIFY_PIN,
    type: VerifyPinResponseDto,
  })
  signUpVerifyPin(
    @Body() verifyPinBodyDto: VerifyPinBodyDto,
  ): Promise<VerifyPinResponseDto> {
    return this.MobileAuthService.verifyPin(verifyPinBodyDto);
  }

  /*************************************resendPin***********************************/
  @Post(AUTH_ROUTE.RESEND_PIN.path)
  @Public()
  @ResponseMessage(AUTH_ROUTE.RESEND_PIN.responseMessage)
  @SwaggerResponse({
    ...AUTH_ROUTE.RESEND_PIN,
    type: ResendPinResponseDto,
  })
  resendPin(
    @Body() resendPinBodyDto: ResendPinBodyDto,
  ): Promise<ResendPinResponseDto> {
    return this.MobileAuthService.resendPin(resendPinBodyDto);
  }

  /************************************completeSignUp********************************** */

  @Patch(AUTH_ROUTE.COMPLETE_SIGN_UP.path)
  @Public()
  @ResponseMessage(AUTH_ROUTE.COMPLETE_SIGN_UP.responseMessage)
  @SwaggerResponse({
    ...AUTH_ROUTE.COMPLETE_SIGN_UP,
    type: GetMeResponseDto,
  })
  completeSignUp(
    @Body() completeProfileBodyDto: CompleteProfileBodyDto,
  ): Promise<GetMeResponseDto> {
    return this.MobileAuthService.completeSignUp(completeProfileBodyDto);
  }
  /*************************************MobileSignIn***********************************/
  @Post(AUTH_ROUTE.SIGN_IN.mobilePath)
  @Public()
  @UseGuards(MobileLocalGuard)
  @ResponseMessage(AUTH_ROUTE.SIGN_IN.responseMessage)
  @ApiBody({ type: MobileSignInBodyDto })
  async mobileSignIn(
    @CurrentUser() user: MobileUser,
  ): Promise<MobileSignInResponseDto> {
    return this.MobileAuthService.signIn(user);
  }

  /*******************************MobileRefreshTokens***********************************/
  @Post(AUTH_ROUTE.REFRESH_TOKENS.mobilePath)
  @Public()
  @Roles(Role.CUSTOMER)
  @UseGuards(MobileRefreshTokenGuard)
  @ResponseMessage(AUTH_ROUTE.REFRESH_TOKENS.responseMessage)
  @SwaggerResponse({
    ...AUTH_ROUTE.REFRESH_TOKENS,
    type: MobileSignInResponseDto,
  })
  async mobileRefreshTokens(
    @CurrentUser() JwtRefreshPayload: JwtRefreshPayload,
  ): Promise<MobileSignInResponseDto> {
    return this.MobileAuthService.mobileRefreshTokens(JwtRefreshPayload);
  }

  /*************************************MobileGetMe***********************************/
  @Get(AUTH_ROUTE.ME.path)
  @ResponseMessage(AUTH_ROUTE.ME.responseMessage)
  @Roles(Role.CUSTOMER)
  @SwaggerResponse({
    ...AUTH_ROUTE.ME,
    type: GetMeResponseDto,
  })
  /**
   * Get the current authenticated user's profile information.
   * @param user - SafeUser object containing user information
   * @returns Promise with user profile information
   */
  getMe(@CurrentUser() user: MobileUser): Promise<GetMeResponseDto> {
    return this.MobileAuthService.getMe(user);
  }
  /*************************************MobileSignOut***********************************/
  @Post(AUTH_ROUTE.SIGN_OUT.mobilePath)
  @ResponseMessage(AUTH_ROUTE.SIGN_OUT.responseMessage)
  @SwaggerResponse({
    ...AUTH_ROUTE.SIGN_OUT,
    type: SignOutResponseDto,
  })
  async mobileSignOut(
    @Body() dto: MobileSignOutDto,
  ): Promise<SignOutResponseDto> {
    return this.MobileAuthService.mobileSignOut(dto.refreshToken);
  }

  /*********************************MobileForgotPassword*********************************/
  @Public()
  @Post(AUTH_ROUTE.FORGOT_PASSWORD.mobilePath)
  @ResponseMessage(AUTH_ROUTE.FORGOT_PASSWORD.responseMessage)
  @SwaggerResponse({
    ...AUTH_ROUTE.FORGOT_PASSWORD,
    type: MobileForgotPasswordResponseDto,
  })
  async mobileForgotPassword(
    @Body() mobileForgotPasswordDto: MobileForgotPasswordDto,
  ): Promise<MobileForgotPasswordResponseDto> {
    return this.MobileAuthService.mobileForgotPassword(mobileForgotPasswordDto);
  }

  /*************************************verifyResetPin***********************************/
  @Public()
  @Post(AUTH_ROUTE.VERIFY_PIN.resetPinPath)
  @ResponseMessage(AUTH_ROUTE.VERIFY_PIN.responseMessage)
  @SwaggerResponse({
    ...AUTH_ROUTE.VERIFY_PIN,
    type: VerifyPinBodyDto,
  })
  async mobileVerifyResetPin(
    @Body() verifyPinBodyDto: VerifyPinBodyDto,
  ): Promise<{ resetToken: string }> {
    return this.MobileAuthService.mobileVerifyResetPin(verifyPinBodyDto);
  }

  /*************************************resetPassword***********************************/
  @Public()
  @Post(AUTH_ROUTE.RESET_PASSWORD.mobilePath)
  @ResponseMessage(AUTH_ROUTE.RESET_PASSWORD.responseMessage)
  @SwaggerResponse({
    ...AUTH_ROUTE.RESET_PASSWORD,
    type: ResetPasswordResponseDto,
  })
  async mobileResetPassword(
    @Body() dto: MobileResetPasswordDto,
  ): Promise<ResetPasswordResponseDto> {
    return this.MobileAuthService.mobileResetPassword(dto);
  }
}
