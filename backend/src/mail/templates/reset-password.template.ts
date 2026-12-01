/* ************************************************************************** */
/*                      Reset Password Email Template                        */
/* ************************************************************************** */

interface ResetPasswordTemplateContext {
  resetLink: string;
  expiresInMinutes: number;
}

export const resetPasswordTemplate = ({
  resetLink,
  expiresInMinutes,
}: ResetPasswordTemplateContext): string =>
  `
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="en">
	<head>
		<meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
		<meta name="viewport" content="width=device-width, initial-scale=1.0" />
		<meta name="color-scheme" content="light" />
		<meta name="supported-color-schemes" content="light" />
		<title>Reset Your Password</title>
		<!--[if mso]>
			<noscript>
				<xml>
					<o:OfficeDocumentSettings>
						<o:PixelsPerInch>96</o:PixelsPerInch>
					</o:OfficeDocumentSettings>
				</xml>
			</noscript>
		<![endif]-->
		<style type="text/css">
			/* Minimal reset — Gmail keeps <style> in <head> partially but strips classes */
			body,
			table,
			td,
			a {
				-webkit-text-size-adjust: 100%;
				-ms-text-size-adjust: 100%;
			}

			table,
			td {
				mso-table-lspace: 0pt;
				mso-table-rspace: 0pt;
			}

			img {
				-ms-interpolation-mode: bicubic;
				border: 0;
				outline: none;
				text-decoration: none;
			}

			body {
				margin: 0 !important;
				padding: 0 !important;
				width: 100% !important;
			}

			/* Outlook button fix */
			.btn-fallback a {
				color: #0b1f7a !important;
				text-decoration: none !important;
			}
		</style>
	</head>

	<body
		style="
			margin: 0;
			padding: 0;
			background-color: #f2f6ff;
			font-family: &quot;Segoe UI&quot;, Helvetica, Arial, sans-serif;
			-webkit-font-smoothing: antialiased;
		"
	>
		<!-- Preheader (hidden preview text) -->
		<div
			style="
				display: none;
				max-height: 0;
				overflow: hidden;
				font-size: 1px;
				line-height: 1px;
				color: #f2f6ff;
				mso-hide: all;
			"
		>
			Reset your password — this link expires in ${expiresInMinutes}
			minutes.&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;
		</div>

		<!-- ═══ OUTER WRAPPER ═══ -->
		<table
			role="presentation"
			border="0"
			cellpadding="0"
			cellspacing="0"
			width="100%"
			style="background-color: #f2f6ff; min-width: 100%"
		>
			<tr>
				<td align="center" style="padding: 48px 16px 64px 16px">
					<!-- ═══ CARD ═══ -->
					<table
						role="presentation"
						border="0"
						cellpadding="0"
						cellspacing="0"
						width="540"
						style="
							max-width: 540px;
							width: 100%;
							background-color: #ffffff;
							border-radius: 16px;
							overflow: hidden;
							border: 1px solid rgba(20, 60, 200, 0.09);
						"
						class="card"
					>
						<!-- ═══ HEADER ═══ -->
						<tr>
							<td
								style="
									background-color: #0b1f7a;
									padding: 0;
									border-radius: 16px 16px 0 0;
									overflow: hidden;
								"
							>
								<!-- Header inner table -->
								<table
									role="presentation"
									border="0"
									cellpadding="0"
									cellspacing="0"
									width="100%"
								>
									<!-- Yellow accent bar top -->
									<tr>
										<td
											style="
												height: 4px;
												background: linear-gradient(
													90deg,
													#ffd320 0%,
													#f5a800 50%,
													#ffd320 100%
												);
												line-height: 4px;
												font-size: 4px;
											"
										>
											&nbsp;
										</td>
									</tr>

									<!-- Header content -->
									<tr>
										<td style="padding: 40px 44px 44px 44px">
											<!-- Eyebrow pill -->
											<table
												role="presentation"
												border="0"
												cellpadding="0"
												cellspacing="0"
											>
												<tr>
													<td
														style="
															background-color: rgba(255, 211, 32, 0.14);
															border: 1px solid rgba(255, 211, 32, 0.4);
															border-radius: 100px;
															padding: 5px 14px 5px 10px;
															margin-bottom: 16px;
														"
													>
														<table
															role="presentation"
															border="0"
															cellpadding="0"
															cellspacing="0"
														>
															<tr>
																<td
																	style="
																		width: 7px;
																		height: 7px;
																		background-color: #ffd320;
																		border-radius: 50%;
																		vertical-align: middle;
																	"
																	width="7"
																	height="7"
																></td>
																<td
																	style="
																		padding-left: 7px;
																		font-size: 10px;
																		font-weight: 700;
																		color: #ffd320;
																		letter-spacing: 1px;
																		text-transform: uppercase;
																		font-family:
																			&quot;Segoe UI&quot;, Helvetica, Arial,
																			sans-serif;
																		vertical-align: middle;
																		white-space: nowrap;
																	"
																>
																	Security Notice
																</td>
															</tr>
														</table>
													</td>
												</tr>
											</table>

											<!-- Spacer -->
											<div
												style="height: 16px; line-height: 16px; font-size: 16px"
											>
												&nbsp;
											</div>

											<!-- Headline -->
											<p
												style="
													margin: 0;
													font-family:
														Georgia, &quot;Times New Roman&quot;, serif;
													font-size: 34px;
													font-weight: 400;
													color: #eef2ff;
													line-height: 1.16;
													letter-spacing: -0.5px;
												"
											>
												Reset your 
												<em style="font-style: italic; color: #ffd320"
													>password</em
												>
											</p>
										</td>
									</tr>

									<!-- Yellow bottom bar -->
									<tr>
										<td
											style="
												height: 3px;
												background-color: #ffd320;
												line-height: 3px;
												font-size: 3px;
											"
										>
											&nbsp;
										</td>
									</tr>
								</table>
							</td>
						</tr>
						<!-- end HEADER -->

						<!-- ═══ BODY ═══ -->
						<tr>
							<td
								style="background-color: #ffffff; padding: 40px 44px 36px 44px"
							>
								<!-- Greeting -->
								<p
									style="
										margin: 0 0 6px 0;
										font-family:
											&quot;Segoe UI&quot;, Helvetica, Arial, sans-serif;
										font-size: 12px;
										font-weight: 700;
										color: #1434c8;
										letter-spacing: 0.6px;
										text-transform: uppercase;
									"
								>
									Hi there,
								</p>

								<!-- Body text -->
								<p
									style="
										margin: 0 0 32px 0;
										font-family:
											&quot;Segoe UI&quot;, Helvetica, Arial, sans-serif;
										font-size: 15px;
										line-height: 1.78;
										color: #5a6690;
									"
								>
									We received a request to reset the password linked to your
									account. Use the button below to set a new one — it only takes
									a moment.
								</p>

								<!-- CTA Button -->
								<table
									role="presentation"
									border="0"
									cellpadding="0"
									cellspacing="0"
									width="100%"
								>
									<tr>
										<td align="center" style="padding-bottom: 10px">
											
											<a
												href="${resetLink}"
												style="
													display: inline-block;
													padding: 16px 44px;
													background-color: #ffd320;
													color: #0b1f7a;
													text-decoration: none;
													border-radius: 12px;
													font-family:
														&quot;Segoe UI&quot;, Helvetica, Arial, sans-serif;
													font-size: 14px;
													font-weight: 800;
													letter-spacing: 0.2px;
													mso-hide: all;
												"
											>
												Reset My Password &rarr;
											</a>
											<!--<![endif]-->
										</td>
									</tr>
									<tr>
										<td align="center">
											<p
												style="
													margin: 0;
													font-family:
														&quot;Segoe UI&quot;, Helvetica, Arial, sans-serif;
													font-size: 11.5px;
													color: #b0bad8;
												"
											>
												Opens a secure, encrypted page
											</p>
										</td>
									</tr>
								</table>

								<!-- Divider -->
								<table
									role="presentation"
									border="0"
									cellpadding="0"
									cellspacing="0"
									width="100%"
								>
									<tr>
										<td style="padding: 32px 0">
											<table
												role="presentation"
												border="0"
												cellpadding="0"
												cellspacing="0"
												width="100%"
											>
												<tr>
													<td
														style="
															height: 1px;
															background-color: #e8ecfa;
															line-height: 1px;
															font-size: 1px;
														"
													>
														&nbsp;
													</td>
												</tr>
											</table>
										</td>
									</tr>
								</table>

								<!-- Notice box -->
								<table
									role="presentation"
									border="0"
									cellpadding="0"
									cellspacing="0"
									width="100%"
									style="margin-bottom: 28px"
								>
									<tr>
										<td
											style="
												background-color: #fffbea;
												border: 1px solid rgba(245, 168, 0, 0.3);
												border-left: 4px solid #ffd320;
												border-radius: 0 10px 10px 0;
												padding: 15px 18px;
											"
										>
											<table
												role="presentation"
												border="0"
												cellpadding="0"
												cellspacing="0"
												width="100%"
											>
												<tr>
													<td
														style="
															width: 24px;
															vertical-align: top;
															padding-right: 12px;
															font-size: 16px;
															line-height: 1.5;
														"
														width="24"
													>
														⏳
													</td>
													<td style="vertical-align: top">
														<p
															style="
																margin: 0;
																font-family:
																	&quot;Segoe UI&quot;, Helvetica, Arial,
																	sans-serif;
																font-size: 13px;
																line-height: 1.72;
																color: #7a5a00;
															"
														>
															This link expires in
															<strong style="color: #a06a00; font-weight: 700"
																>${expiresInMinutes} minutes</strong
															>. If you didn't request a password reset, safely
															ignore this email — your account remains secure
															and unchanged.
														</p>
													</td>
												</tr>
											</table>
										</td>
									</tr>
								</table>

								<!-- Fallback label -->
								<p
									style="
										margin: 0 0 8px 0;
										font-family:
											&quot;Segoe UI&quot;, Helvetica, Arial, sans-serif;
										font-size: 10.5px;
										font-weight: 700;
										color: #b0bad8;
										text-transform: uppercase;
										letter-spacing: 0.9px;
									"
								>
									Button not working?
								</p>

								<!-- Fallback link box -->
								<table
									role="presentation"
									border="0"
									cellpadding="0"
									cellspacing="0"
									width="100%"
								>
									<tr>
										<td
											style="
												background-color: #f5f7ff;
												border: 1px solid #dde2f5;
												border-radius: 8px;
												padding: 12px 14px;
											"
										>
											<a
												href="${resetLink}"
												style="
													font-family:
														&quot;Courier New&quot;, Courier, monospace;
													font-size: 10.5px;
													color: #5a6ab0;
													text-decoration: none;
													word-break: break-all;
													line-height: 1.72;
													display: block;
												"
											>
												${resetLink}
											</a>
										</td>
									</tr>
								</table>
							</td>
						</tr>
						<!-- end BODY -->

						<!-- ═══ FOOTER ═══ -->
						<tr>
							<td
								style="
									background-color: #f8f9ff;
									border-top: 1px solid #e8ecfa;
									padding: 22px 44px 28px 44px;
									text-align: center;
									border-radius: 0 0 16px 16px;
								"
							>
								<!-- Footer logo mark -->
								<table
									role="presentation"
									border="0"
									cellpadding="0"
									cellspacing="0"
									align="center"
									style="margin-bottom: 12px"
								>
									<tr>
										<td
											style="
												width: 28px;
												height: 28px;
												background-color: #ffd320;
												border-radius: 7px;
												text-align: center;
												vertical-align: middle;
											"
											width="28"
											height="28"
										>
											<span
												style="
													font-size: 13px;
													font-weight: 900;
													color: #0b1f7a;
													line-height: 28px;
													font-family:
														&quot;Segoe UI&quot;, Helvetica, Arial, sans-serif;
												"
												>S</span
											>
										</td>
									</tr>
								</table>

								<p
									style="
										margin: 0 0 3px 0;
										font-family:
											&quot;Segoe UI&quot;, Helvetica, Arial, sans-serif;
										font-size: 11.5px;
										color: #c0c8e0;
										line-height: 1.65;
									"
								>
									&copy; ${new Date().getFullYear()} StockUp. All rights
									reserved.
								</p>
								<p
									style="
										margin: 0;
										font-family:
											&quot;Segoe UI&quot;, Helvetica, Arial, sans-serif;
										font-size: 11.5px;
										color: #c0c8e0;
										line-height: 1.65;
									"
								>
									Automated security email &mdash; please do not reply directly.
								</p>
							</td>
						</tr>
						<!-- end FOOTER -->
					</table>
					<!-- end CARD -->
				</td>
			</tr>
		</table>
		<!-- end OUTER WRAPPER -->
	</body>
</html>
`.trim();
