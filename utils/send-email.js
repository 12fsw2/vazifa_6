const nodemailer = require("nodemailer")
const CustomErrorHandler = require("../error/custom-error.handler")

async function sendMessage(code, email) {
    try {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: "dushamboyevabror@gmail.com",
                pass: process.env.GOOGLE_PASS
            }
        })

        await transporter.sendMail({
            subject: "Lesson",
            from: "dushamboyevabror@gmail.com",
            to: email,
            text: `
           <!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>EBOOKVERSE</title>

  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: Arial, Helvetica, sans-serif;
      background-color: #0f172a;
      color: #f8fafc;
    }

    header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 60px;
      background-color: #111827;
    }

    header h1 {
      font-size: 22px;
      letter-spacing: 2px;
      color: #6366f1;
    }

    nav a {
      margin-left: 25px;
      text-decoration: none;
      color: #cbd5e1;
      font-size: 14px;
      transition: 0.3s;
    }

    nav a:hover {
      color: #6366f1;
    }

    .hero {
      text-align: center;
      padding: 100px 20px;
      background: linear-gradient(135deg, #1e293b, #0f172a);
    }

    .hero h2 {
      font-size: 40px;
      margin-bottom: 20px;
    }

    .hero p {
      color: #94a3b8;
      max-width: 600px;
      margin: auto;
      line-height: 26px;
    }

    .hero button {
      margin-top: 30px;
      padding: 14px 35px;
      border: none;
      border-radius: 30px;
      background-color: #6366f1;
      color: white;
      font-weight: bold;
      cursor: pointer;
      transition: 0.3s;
    }

    .hero button:hover {
      background-color: #4f46e5;
    }

    .books {
      padding: 80px 60px;
    }

    .books h3 {
      margin-bottom: 40px;
      font-size: 28px;
    }

    .book-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 30px;
    }

    .card {
      background-color: #1e293b;
      border-radius: 15px;
      overflow: hidden;
      transition: 0.4s;
      cursor: pointer;
    }

    .card:hover {
      transform: translateY(-10px);
      box-shadow: 0 10px 30px rgba(99,102,241,0.4);
    }

    .card img {
      width: 100%;
      height: 280px;
      object-fit: cover;
    }

    .card-content {
      padding: 20px;
    }

    .card h4 {
      margin-bottom: 10px;
    }

    .card p {
      font-size: 14px;
      color: #94a3b8;
      margin-bottom: 15px;
    }

    .card button {
      padding: 8px 18px;
      border: none;
      border-radius: 20px;
      background-color: #6366f1;
      color: white;
      font-size: 13px;
      cursor: pointer;
    }

    footer {
      text-align: center;
      padding: 30px;
      background-color: #111827;
      color: #64748b;
      font-size: 13px;
      margin-top: 80px;
    }
  </style>
</head>

<body>

<header>
  <h1>EBOOKVERSE</h1>
  <nav>
    <a href="#">Bosh sahifa</a>
    <a href="#">Kitoblar</a>
    <a href="#">Janrlar</a>
    <a href="#">Kirish</a>
  </nav>
</header>

<section class="hero">
  <h2>Siz uchun yangi bilim olami</h2>
  <p>
    Har bir kitob – yangi fikr. Har bir sahifa – yangi orzu.
    Eng sara asarlar endi bir joyda.
  </p>
  <button>Kitoblarni ko‘rish</button>
</section>

<section class="books">
  <h3>Eng mashhur kitoblar</h3>

  <div class="book-grid">

    <div class="card">
      <img src="https://picsum.photos/300/400?1">
      <div class="card-content">
        <h4>Atomic Habits</h4>
        <p>Odatlar orqali hayotingizni o‘zgartiring.</p>
        <button>Ko‘proq</button>
      </div>
    </div>

    <div class="card">
      <img src="https://picsum.photos/300/400?2">
      <div class="card-content">
        <h4>Rich Dad Poor Dad</h4>
        <p>Moliyaviy savodxonlik asoslari.</p>
        <button>Ko‘proq</button>
      </div>
    </div>

    <div class="card">
      <img src="https://picsum.photos/300/400?3">
      <div class="card-content">
        <h4>Ikki Eshik Orasi</h4>
        <p>Hayot va insoniylik haqida chuqur asar.</p>
        <button>Ko‘proq</button>
      </div>
    </div>

  </div>
</section>

<footer>
  © 2026 EBOOKVERSE | Barcha huquqlar himoyalangan
</footer>

</body>
</html>
           `
        })

    } catch (error) {
        throw CustomErrorHandler.InternalServerError(error.message)
    }
}

module.exports = sendMessage