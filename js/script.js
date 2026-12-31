/* ============================================================
   Millennials 2000x — общие скрипты сайта
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Мобильное меню ---------- */
  var burger = document.querySelector('.burger');
  var nav = document.querySelector('.main-nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.textContent = open ? '✕' : '☰';
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        burger.textContent = '☰';
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Появление блоков при прокрутке ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('visible'); });
    }
  }

  /* ---------- Кнопка «наверх» ---------- */
  var toTop = document.querySelector('.to-top');
  if (toTop) {
    window.addEventListener('scroll', function () {
      toTop.classList.toggle('show', window.scrollY > 600);
    }, { passive: true });
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Калькулятор возраста (главная) ---------- */
  var birthInput = document.getElementById('birthYear');
  var calcBtn = document.getElementById('calcBtn');
  var calcResult = document.getElementById('calcResult');
  if (birthInput && calcResult) {
    var pluralYears = function (n) {
      var n10 = n % 10, n100 = n % 100;
      if (n10 === 1 && n100 !== 11) return 'год';
      if (n10 >= 2 && n10 <= 4 && (n100 < 10 || n100 >= 20)) return 'года';
      return 'лет';
    };
    var ageIn = function (year, target) {
      var age = target - year;
      if (age < 0) return 'ещё не родился';
      if (age === 0) return 'родился';
      return age + ' ' + pluralYears(age);
    };
    var calcAge = function () {
      var year = parseInt(birthInput.value, 10);
      if (!year || year < 1970 || year > 2012) {
        calcResult.innerHTML = 'Введите год рождения от 1970 до 2012 — и я всё посчитаю 🙂';
        calcResult.classList.add('show');
        return;
      }
      var verdict;
      if (year >= 1981 && year <= 1996) verdict = '🎯 Настоящий миллениал! Ты — герой этого сайта.';
      else if (year > 1996) verdict = '🕹 Ты из поколения Z, но эпоху 2000-х застал краем — и это тоже круто.';
      else verdict = '👑 Ты старше миллениалов — значит, видел всё это первым. Респект!';
      calcResult.innerHTML =
        '<strong>В 2000 году тебе было: ' + ageIn(year, 2000) + '.</strong>' +
        '<br>В 2005-м — ' + ageIn(year, 2005) + ', в 2010-м — ' + ageIn(year, 2010) + '.' +
        '<br>' + verdict;
      calcResult.classList.add('show');
    };
    if (calcBtn) calcBtn.addEventListener('click', calcAge);
    birthInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') calcAge();
    });
  }

  /* ---------- Тамагочи (страница «Гаджеты») ---------- */
  var tama = document.getElementById('tamagotchi');
  if (tama) {
    var pet = document.getElementById('tamaPet');
    var msg = document.getElementById('tamaMessage');
    var hungerBar = document.getElementById('tamaHunger');
    var moodBar = document.getElementById('tamaMood');
    var state = { hunger: 70, mood: 65, sleeping: false };
    var clamp = function (v) { return Math.max(0, Math.min(100, v)); };
    var render = function () {
      hungerBar.style.width = state.hunger + '%';
      moodBar.style.width = state.mood + '%';
      var emoji = '😊';
      if (state.sleeping) emoji = '😴';
      else if (state.hunger <= 15 || state.mood <= 15) emoji = '🥺';
      else if (state.hunger < 35 || state.mood < 35) emoji = '😢';
      else if (state.hunger > 80 && state.mood > 80) emoji = '🥳';
      pet.textContent = emoji;
    };
    var say = function (text) { msg.textContent = text; };
    var pop = function () {
      pet.classList.remove('pop');
      void pet.offsetWidth;
      pet.classList.add('pop');
    };
    tama.querySelectorAll('[data-tama]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var action = btn.getAttribute('data-tama');
        if (action === 'feed') {
          state.sleeping = false;
          state.hunger = clamp(state.hunger + 18);
          state.mood = clamp(state.mood + 4);
          say('Ням-ням! Очень вкусно! 🍎');
        } else if (action === 'play') {
          state.sleeping = false;
          state.mood = clamp(state.mood + 16);
          state.hunger = clamp(state.hunger - 6);
          say('Ура, играем! 🎮');
        } else if (action === 'sleep') {
          state.sleeping = true;
          state.mood = clamp(state.mood + 8);
          state.hunger = clamp(state.hunger - 4);
          say('Хр-р-р… Тихонько, я сплю 😴');
        }
        pop();
        render();
      });
    });
    setInterval(function () {
      if (state.sleeping) {
        state.mood = clamp(state.mood + 1);
      } else {
        state.hunger = clamp(state.hunger - 2);
        state.mood = clamp(state.mood - 1);
        if (state.hunger < 25 && Math.random() < 0.5) say('Я голодный… Покорми меня! 🥺');
        else if (state.mood < 25 && Math.random() < 0.5) say('Мне скучно… Поиграй со мной! 🎈');
      }
      render();
    }, 4000);
    render();
  }

  /* ---------- Тест «Насколько ты миллениал?» ---------- */
  var quizForm = document.getElementById('quizForm');
  if (quizForm) {
    var quizResult = document.getElementById('quizResult');
    var totalQuestions = 10;
    quizForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var score = 0;
      var answered = 0;
      for (var i = 1; i <= totalQuestions; i++) {
        var checked = quizForm.querySelector('input[name="q' + i + '"]:checked');
        if (checked) {
          answered++;
          score += parseInt(checked.value, 10);
        }
      }
      if (answered < totalQuestions) {
        quizResult.className = 'quiz-result show warn';
        quizResult.innerHTML = '<strong>Ответь на все вопросы!</strong><br>Осталось вопросов: ' + (totalQuestions - answered) + '.';
        quizResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      var title, text;
      if (score >= 17) {
        title = '🏆 Хранитель эпохи!';
        text = 'Ты не просто миллениал — ты живой архив 2000-х. Аська, болванки, «Змейка» и «Южный парк» — всё это твоё. Ты помнишь мир до смартфонов и можешь рассказать о нём другим.';
      } else if (score >= 12) {
        title = '📼 Настоящий миллениал!';
        text = 'Ты застал всё главное: кнопочные телефоны, диалап, CD с музыкой и первые соцсети. Эпоха 2000-х — твоя родная.';
      } else if (score >= 7) {
        title = '🕹 Миллениал наполовину';
        text = 'Что-то прошло мимо, но эпоха тебе знакома: ты слышал про аську, «Змейку» и PlayStation 2. Есть куда копать — загляни в наши разделы!';
      } else {
        title = '🌱 Другое поколение';
        text = 'Ты вырос уже в цифровом мире нового века. Но эпоха 2000-х — это интересно: загляни в раздел «2000 год» и узнай, каким было детство миллениалов.';
      }
      quizResult.className = 'quiz-result show';
      quizResult.innerHTML =
        '<div class="quiz-score">' + score + ' из 20</div>' +
        '<h3>' + title + '</h3>' +
        '<p>' + text + '</p>' +
        '<button type="button" class="btn btn-ghost" id="quizReset">Пройти ещё раз</button>';
      quizResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
      var resetBtn = document.getElementById('quizReset');
      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          quizForm.reset();
          quizResult.className = 'quiz-result';
          quizResult.innerHTML = '';
          quizForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    });
  }

  /* ---------- Если картинка не загрузилась — прячем её ---------- */
  document.querySelectorAll('img').forEach(function (img) {
    img.addEventListener('error', function () {
      img.style.display = 'none';
    });
  });
})();
