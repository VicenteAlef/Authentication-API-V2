// src/utils/emailTemplate.js

export function getEmailTemplate(code) {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        /* Reset básico para clientes de email */
        body { margin: 0; padding: 0; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f4f4f7; color: #51545E; }
        .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
        .content { background-color: #ffffff; border-radius: 8px; padding: 40px; box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1); }
        .header { text-align: center; margin-bottom: 30px; }
        .logo { font-size: 24px; font-weight: bold; color: #333; text-decoration: none; }
        .code-container { background-color: #f0f4f8; border-radius: 6px; padding: 20px; text-align: center; margin: 30px 0; border: 1px dashed #cbd5e0; }
        .code { font-size: 32px; font-weight: bold; letter-spacing: 8px; color: #2d3748; display: block; }
        .footer { text-align: center; margin-top: 30px; font-size: 12px; color: #a0aec0; }
        .warning { font-size: 14px; color: #718096; margin-top: 20px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="content">
          <div class="header">
            <div class="logo">Minha Aplicação</div>
          </div>
          
          <h2 style="color: #333; margin-top: 0;">Autenticação Segura</h2>
          
          <p>Olá,</p>
          <p>Recebemos uma solicitação de acesso à sua conta. Use o código abaixo para concluir a verificação:</p>
          
          <div class="code-container">
            <span class="code">${code}</span>
          </div>
          
          <p class="warning">Este código expira em <strong>10 minutos</strong>.</p>
          <p style="font-size: 14px;">Se você não solicitou este código, por favor ignore este email.</p>
        </div>
        
        <div class="footer">
          <p>&copy; ${new Date().getFullYear()} Minha Aplicação. Todos os direitos reservados.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}
