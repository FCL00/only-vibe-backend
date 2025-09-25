export const createEmailTemplate = (username: string, brand_name: string, client_url: string) => {
    const date = new Date().getFullYear()
    return `
        <!doctype html>
        <html lang="en">
        <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width">
        <title>Welcome</title>
        </head>
        <body style="margin:0; padding:0; background-color:#f9fafb; font-family: Arial, sans-serif; color:#333;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f9fafb; padding:30px 0;">
            <tr>
            <td align="center">
                <table role="presentation" width="500" cellpadding="0" cellspacing="0" style="background:#ffffff; border-radius:6px; overflow:hidden; padding:30px; text-align:left;">
                <tr>
                    <td>
                    <h2 style="margin:0 0 12px 0; font-size:22px; color:#111;">
                        Welcome, ${username}! 🎉
                    </h2>
                    <p style="margin:0 0 20px 0; font-size:15px; line-height:1.5; color:#555;">
                        Thanks for signing up. You can get started by clicking the button below:
                    </p>
                    <p style="text-align:center; margin:0 0 25px 0;">
                        <a href="${client_url}" style="background:#2563eb; color:#ffffff; text-decoration:none; padding:12px 22px; border-radius:5px; font-size:15px; font-weight:bold; display:inline-block;">
                            Go to ${brand_name}
                        </a>
                    </p>
                    <p style="margin:0; font-size:13px; color:#777;">
                        If the button doesn’t work, copy and paste this link into your browser:<br>
                        <a href="${client_url}" style="color:#2563eb; word-break:break-all;">${client_url}</a>
                    </p>
                    </td>
                </tr>
                </table>

                <p style="margin-top:15px; font-size:12px; color:#999;">
                © ${date} Your Company. All rights reserved.
                </p>
            </td>
            </tr>
        </table>
        </body>
        </html>

    `
}

