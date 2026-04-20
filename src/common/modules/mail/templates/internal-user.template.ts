/* ************************************************************************** */
/*                      Create Internal User Email Template                  */
/* ************************************************************************** */
 
interface CreateInternalUserTemplateContext {
  signInUrl: string;
  username: string;
  email: string;
  password: string;
  role: string;
  year: number;
}
 
export const createInternalUserTemplate = ({
  signInUrl,
  username,
  email,
  password,
  role,
  year,
}: CreateInternalUserTemplateContext): string =>
  `
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="en">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="light" />
  <meta name="supported-color-schemes" content="light" />
  <title>Welcome to StockUp</title>
  <style type="text/css">
    body, table, td, a { -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%; }
    table, td { mso-table-lspace:0pt; mso-table-rspace:0pt; }
    img { -ms-interpolation-mode:bicubic; border:0; outline:none; text-decoration:none; }
    body { margin:0!important; padding:0!important; width:100%!important; }
  </style>
</head>
 
<body style="margin:0;padding:0;background-color:#f4f4f5;font-family:'Segoe UI',Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;">
 
  <!-- Preheader -->
  <div style="display:none;max-height:0;overflow:hidden;font-size:1px;line-height:1px;color:#f4f4f5;mso-hide:all;">
    Your StockUp account is ready — sign in with the credentials below.&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;
  </div>
 
  <!-- OUTER WRAPPER -->
  <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color:#f4f4f5;min-width:100%;">
    <tr>
      <td align="center" style="padding:48px 16px 64px 16px;">
 
        <!-- CARD -->
        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="540"
          style="max-width:540px;width:100%;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid rgba(15,23,42,0.09);">
 
          <!-- HEADER -->
          <tr>
            <td style="background-color:#0f172a;padding:0;border-radius:16px 16px 0 0;overflow:hidden;">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
 
                <!-- Amber accent bar top -->
                <tr>
                  <td style="height:4px;background:#f59e0b;line-height:4px;font-size:4px;">&nbsp;</td>
                </tr>
 
                <!-- Header content -->
                <tr>
                  <td style="padding:40px 44px 44px 44px;">
 
                    <!-- Eyebrow pill -->
                    <table role="presentation" border="0" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="background-color:rgba(245,158,11,0.14);border:1px solid rgba(245,158,11,0.4);border-radius:100px;padding:5px 14px 5px 10px;margin-bottom:16px;">
                          <table role="presentation" border="0" cellpadding="0" cellspacing="0">
                            <tr>
                              <td style="width:7px;height:7px;background-color:#f59e0b;border-radius:50%;vertical-align:middle;" width="7" height="7"></td>
                              <td style="padding-left:7px;font-size:10px;font-weight:700;color:#f59e0b;letter-spacing:1px;text-transform:uppercase;font-family:'Segoe UI',Helvetica,Arial,sans-serif;vertical-align:middle;white-space:nowrap;">
                                New Account
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>
 
                    <!-- Spacer -->
                    <div style="height:16px;line-height:16px;font-size:16px;">&nbsp;</div>
 
                    <!-- Headline -->
                    <p style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:34px;font-weight:400;color:#f1f5f9;line-height:1.16;letter-spacing:-0.5px;">
                      Welcome to <em style="font-style:italic;color:#f59e0b;">StockUp</em>
                    </p>
                  </td>
                </tr>
 
                <!-- Amber bottom bar -->
                <tr>
                  <td style="height:3px;background-color:#f59e0b;line-height:3px;font-size:3px;">&nbsp;</td>
                </tr>
              </table>
            </td>
          </tr>
          <!-- end HEADER -->
 
          <!-- BODY -->
          <tr>
            <td style="background-color:#ffffff;padding:40px 44px 36px 44px;">
 
              <!-- Greeting label -->
              <p style="margin:0 0 6px 0;font-family:'Segoe UI',Helvetica,Arial,sans-serif;font-size:12px;font-weight:700;color:#92400e;letter-spacing:0.6px;text-transform:uppercase;">
                Hi ${username},
              </p>
 
              <!-- Intro text -->
              <p style="margin:0 0 32px 0;font-family:'Segoe UI',Helvetica,Arial,sans-serif;font-size:15px;line-height:1.78;color:#52525b;">
                Your account has been created on the <strong style="color:#18181b;">StockUp Dashboard</strong>.
                Below are your login credentials &mdash; please keep them safe and change your password on first login.
              </p>
 
              <!-- Credentials box -->
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%"
                style="background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;margin-bottom:32px;">
                <tr>
                  <td style="padding:22px 24px;">
 
                    <!-- Username -->
                    <p style="margin:0 0 3px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.9px;color:#94a3b8;font-family:'Segoe UI',Helvetica,Arial,sans-serif;">Username</p>
                    <p style="margin:0 0 16px;font-size:14px;font-weight:500;color:#18181b;font-family:'Segoe UI',Helvetica,Arial,sans-serif;">${username}</p>
 
                    <!-- Email -->
                    <p style="margin:0 0 3px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.9px;color:#94a3b8;font-family:'Segoe UI',Helvetica,Arial,sans-serif;">Email</p>
                    <p style="margin:0 0 16px;font-size:14px;font-weight:500;color:#18181b;font-family:'Segoe UI',Helvetica,Arial,sans-serif;">${email}</p>
 
                    <!-- Password -->
                    <p style="margin:0 0 3px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.9px;color:#94a3b8;font-family:'Segoe UI',Helvetica,Arial,sans-serif;">Temporary Password</p>
                    <p style="margin:0 0 16px;font-family:'Courier New',Courier,monospace;font-size:14px;font-weight:500;color:#18181b;letter-spacing:0.06em;">${password}</p>
 
                    <!-- Role -->
                    <p style="margin:0 0 3px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.9px;color:#94a3b8;font-family:'Segoe UI',Helvetica,Arial,sans-serif;">Role</p>
                    <p style="margin:0;">
                      <span style="display:inline-block;background:#fef3c7;color:#92400e;font-size:12px;font-weight:700;padding:3px 12px;border-radius:999px;font-family:'Segoe UI',Helvetica,Arial,sans-serif;">${role}</span>
                    </p>
 
                  </td>
                </tr>
              </table>
 
              <!-- CTA Button -->
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td align="center" style="padding-bottom:10px;">
                    <a href="${signInUrl}"
                      style="display:inline-block;padding:16px 44px;background-color:#f59e0b;color:#0f172a;text-decoration:none;border-radius:12px;font-family:'Segoe UI',Helvetica,Arial,sans-serif;font-size:14px;font-weight:800;letter-spacing:0.2px;">
                      Sign in to Dashboard &rarr;
                    </a>
                  </td>
                </tr>
                <tr>
                  <td align="center">
                    <p style="margin:0;font-family:'Segoe UI',Helvetica,Arial,sans-serif;font-size:11.5px;color:#b0bac8;">Opens the StockUp secure dashboard</p>
                  </td>
                </tr>
              </table>
 
              <!-- Divider -->
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td style="padding:32px 0;">
                    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                      <tr>
                        <td style="height:1px;background-color:#e8ecfa;line-height:1px;font-size:1px;">&nbsp;</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
 
              <!-- Warning notice -->
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom:28px;">
                <tr>
                  <td style="background-color:#fffbea;border:1px solid rgba(245,158,11,0.3);border-left:4px solid #f59e0b;border-radius:0 10px 10px 0;padding:15px 18px;">
                    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                      <tr>
                        <td style="width:24px;vertical-align:top;padding-right:12px;font-size:16px;line-height:1.5;" width="24">&#9888;&#65039;</td>
                        <td style="vertical-align:top;">
                          <p style="margin:0;font-family:'Segoe UI',Helvetica,Arial,sans-serif;font-size:13px;line-height:1.72;color:#7a5a00;">
                            For security reasons, you will be asked to <strong style="color:#a06a00;font-weight:700;">change your password</strong> on first login.
                            Do not share your credentials with anyone.
                          </p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
 
            </td>
          </tr>
          <!-- end BODY -->
 
          <!-- FOOTER -->
          <tr>
            <td style="background-color:#f8f9ff;border-top:1px solid #e8ecfa;padding:22px 44px 28px 44px;text-align:center;border-radius:0 0 16px 16px;">
 
              <!-- Logo mark -->
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" align="center" style="margin-bottom:12px;">
                <tr>
                  <td style="width:28px;height:28px;background-color:#f59e0b;border-radius:7px;text-align:center;vertical-align:middle;" width="28" height="28">
                    <span style="font-size:13px;font-weight:900;color:#0f172a;line-height:28px;font-family:'Segoe UI',Helvetica,Arial,sans-serif;">S</span>
                  </td>
                </tr>
              </table>
 
              <p style="margin:0 0 3px 0;font-family:'Segoe UI',Helvetica,Arial,sans-serif;font-size:11.5px;color:#c0c8e0;line-height:1.65;">
                &copy; ${year} StockUp. All rights reserved.
              </p>
              <p style="margin:0;font-family:'Segoe UI',Helvetica,Arial,sans-serif;font-size:11.5px;color:#c0c8e0;line-height:1.65;">
                Intelligent E-Commerce Platform Management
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