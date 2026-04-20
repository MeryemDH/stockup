/* ************************************************************************** */
/*                      Create Internal User Email Template                  */
/*              Gmail-compatible: table-based, no JS, inline CSS             */
/* ************************************************************************** */

interface createInternalUserTemplateContext {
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
}: createInternalUserTemplateContext): string =>
  `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Welcome to StockUp</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f4f5;font-family:Arial,sans-serif;color:#18181b;">

  <!-- Outer wrapper -->
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f4f4f5;">
    <tr>
      <td align="center" style="padding:40px 16px;">

        <!-- Card -->
        <table width="560" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;width:100%;background:#ffffff;border-radius:12px;overflow:hidden;">

          <!-- Header -->
          <tr>
            <td style="background-color:#0f172a;padding:36px 40px;text-align:center;">
              <p style="margin:0;color:#f59e0b;font-size:26px;font-weight:700;letter-spacing:-0.5px;">StockUp</p>
              <p style="margin:4px 0 0;color:#94a3b8;font-size:13px;">Intelligent E-Commerce Platform Management</p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:40px;">

              <!-- Greeting -->
              <p style="margin:0 0 12px;font-size:18px;font-weight:600;color:#18181b;">Welcome, ${username} &#x1F44B;</p>

              <!-- Intro text -->
              <p style="margin:0 0 24px;font-size:14px;color:#52525b;line-height:1.7;">
                Your account has been created on the <strong>StockUp Dashboard</strong>.
                Below are your login credentials &mdash; please keep them safe.
              </p>

              <!-- Credentials box -->
              <table width="100%" cellpadding="0" cellspacing="0" border="0"
                style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;margin-bottom:28px;">
                <tr>
                  <td style="padding:20px 24px;">

                    <!-- Username -->
                    <p style="margin:0 0 4px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#94a3b8;">Username</p>
                    <p style="margin:0 0 16px;font-size:14px;font-weight:500;color:#18181b;">${username}</p>

                    <!-- Email -->
                    <p style="margin:0 0 4px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#94a3b8;">Email</p>
                    <p style="margin:0 0 16px;font-size:14px;font-weight:500;color:#18181b;">${email}</p>

                    <!-- Password -->
                    <p style="margin:0 0 4px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#94a3b8;">Temporary Password</p>
                    <p style="margin:0 0 16px;font-size:14px;font-weight:500;color:#18181b;letter-spacing:0.06em;">${password}</p>

                    <!-- Role -->
                    <p style="margin:0 0 4px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#94a3b8;">Role</p>
                    <p style="margin:0;">
                      <span style="display:inline-block;background:#fef3c7;color:#92400e;font-size:12px;font-weight:700;padding:2px 10px;border-radius:999px;">${role}</span>
                    </p>

                  </td>
                </tr>
              </table>

              <!-- CTA button -->
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:28px;">
                <tr>
                  <td align="center">
                    <a href="${signInUrl}"
                      style="display:inline-block;background:#f59e0b;color:#0f172a;font-size:14px;font-weight:700;padding:14px 32px;border-radius:8px;text-decoration:none;letter-spacing:0.02em;">
                      Sign in to Dashboard &rarr;
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Warning -->
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:24px;">
                <tr>
                  <td style="border-left:3px solid #f59e0b;padding:12px 16px;background:#fafafa;font-size:13px;color:#71717a;line-height:1.6;">
                    &#9888;&#65039; For security reasons, you will be asked to change your password on first login.
                    Do not share your credentials with anyone.
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="border-top:1px solid #f4f4f5;padding:24px 40px;text-align:center;font-size:12px;color:#a1a1aa;">
              &copy; ${year} StockUp &middot; All rights reserved
            </td>
          </tr>

        </table>
        <!-- /Card -->

      </td>
    </tr>
  </table>

</body>
</html>
`.trim();
