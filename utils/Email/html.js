export const generateHtml = (otp) => {
  const htmltemplate = `
<!DOCTYPE html>
<html lang="ar" dir="ltr">
<head>
<meta charset="UTF-8">
<title>OTP Verification</title>
</head>
<body style="margin:0; padding:0; background-color:#f2f4f7; font-family: Arial, Helvetica, sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f2f4f7; padding:30px 0;">
    <tr>
      <td align="center">
        <table role="presentation" width="480" cellpadding="0" cellspacing="0" style="background-color:#ffffff; border-radius:10px; overflow:hidden; box-shadow:0 2px 8px rgba(0,0,0,0.06);">

          <tr>
            <td style="background-color:#2f6df6; padding:22px 20px; text-align:center;">
              <h1 style="margin:0; color:#ffffff; font-size:22px; font-weight:bold;">OTP Verification</h1>
            </td>
          </tr>

          <tr>
            <td style="padding:30px 30px 10px 30px;">
              <p style="margin:0 0 15px 0; font-size:16px; color:#222222; font-weight:bold;">Hello,</p>
              <p style="margin:0 0 25px 0; font-size:15px; color:#444444; line-height:1.6;">
                Use the following One-Time Password (OTP) to complete your verification process:
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:0 30px 30px 30px;" align="center">
              <table role="presentation" cellpadding="0" cellspacing="0" style="border:2px dashed #2f6df6; border-radius:8px;">
                <tr>
                  <td style="padding:14px 30px;">
                    <span style="font-size:28px; letter-spacing:10px; font-weight:bold; color:#2f6df6;">${otp}</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:0 30px 30px 30px;">
              <p style="margin:0; font-size:13px; color:#888888; line-height:1.6;">
                This code will expire in 10 minutes. If you didn't request this, please ignore this email.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

  return htmltemplate;
};