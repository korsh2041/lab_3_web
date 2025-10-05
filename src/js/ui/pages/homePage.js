import initHeader from "./../components/initHeader.js";
import initHero from "./../components/initHero.js";
import initBrands from "./../components/initBrands.js";
import initWhatIsGpt from "./../components/initWhatIsGpt.js";
import initFutureHere from "./../components/initFutureHere.js";
import initExceeding from "./../components/initExceeding.js";
import initCta from "./../components/initCta.js";
import initBlog from "./../components/initBlog.js";
import initFooter from "./../components/initFooter.js";
import initBurger from "./../components/initBurger.js";

const createHomePageTemplate = (rootNode) => {
  const template = `
    <section class="section header"></section>
    <section class="section hero_section"></section>
    <section class="section brands_section"></section>
    <section class="section what_is_chatgpt_section"></section>
    <section class="section future_here"></section>
    <section class="section exceeding_expectations"></section>
    <section class="section cta_section"></section>
    <section class="section blog_section"></section>
    <section class="section future-access-section">
      <div class="future-access-container">
        <h2 class="future-access-title">Хотите Шагнуть в Будущее<br>Раньше Других?</h2>
        <div class="future-access-button-container">
          <button class="future-access-button">Запросить ранний доступ</button>
        </div>
      </div>
    </section>
    <footer class="section footer"></footer>
  `;

  rootNode.insertAdjacentHTML("beforeend", template); 
};

const homePage = () => {
  const rootNode = document.querySelector("#root");
  createHomePageTemplate(rootNode);

  // Инициализация всех компонентов
  const headerNode = rootNode.querySelector(".header");
  initHeader(headerNode);

  const heroNode = rootNode.querySelector(".hero_section");
  initHero(heroNode);

  const brandsNode = rootNode.querySelector(".brands_section");
  initBrands(brandsNode);

  const whatIsGptNode = rootNode.querySelector(".what_is_chatgpt_section");
  initWhatIsGpt(whatIsGptNode);

  const futureHereNode = rootNode.querySelector(".future_here");
  initFutureHere(futureHereNode);

  const exceedingNode = rootNode.querySelector(".exceeding_expectations");
  initExceeding(exceedingNode);

  const ctaNode = rootNode.querySelector(".cta_section");
  initCta(ctaNode);

  const blogNode = rootNode.querySelector(".blog_section");
  initBlog(blogNode);

  const footerNode = rootNode.querySelector(".footer");
  initFooter(footerNode);

  // Инициализация бургера
  initBurger(headerNode);
};
export default homePage;