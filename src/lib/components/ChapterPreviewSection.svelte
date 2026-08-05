<script>
  const chapters = [
    {
      number: 1,
      title: "Navigating Romanian Bureaucracy",
      strapline: "Understanding Visas, Residency, and Legal Essentials",
      excerpt:
        "Moving to Romania comes with paperwork, but it becomes manageable when you know the order of each step. This chapter explains visas, residence permits, address registration, and the documents you may need from the General Inspectorate for Immigration. It also introduces the Romanian personal identification number, the CNP, and shows students, employees, retirees, and remote workers how to prepare for appointments and avoid common administrative delays.",
    },
    {
      number: 2,
      title: "Finding Your Home in Romania",
      strapline: "From Bucharest Apartments to Transylvanian Towns",
      excerpt:
        "Romania offers everything from fast-paced city living in Bucharest and Cluj-Napoca to the historic character of Brașov, Sibiu, and smaller Transylvanian towns. This chapter compares regions, explains rental and purchase basics, and helps you assess contracts, deposits, utilities, transport, schools, and neighborhood amenities. You will learn what to verify before signing and how to choose a home that fits both your lifestyle and budget.",
    },
    {
      number: 3,
      title: "Working and Freelancing in Romania",
      strapline: "Strategies for Employment and Freelancing in a New Culture",
      excerpt:
        "Romania has growing opportunities in technology, shared services, engineering, education, healthcare, and tourism. This chapter covers local hiring expectations, CV preparation, networking, employment contracts, and the practical differences between employment and independent work. It also introduces common business structures such as the PFA and SRL, helping you understand which questions to ask an accountant before you begin working or invoicing locally.",
    },
    {
      number: 4,
      title: "Embracing Romanian Life",
      strapline: "Cultural Norms, Social Etiquette, and Making New Connections",
      excerpt:
        "Relocation is about more than documents and housing—it is about feeling at home. This chapter introduces Romanian social etiquette, hospitality, family traditions, holidays, food culture, and everyday communication. You will get practical ideas for learning Romanian, meeting people through local groups and hobbies, and exploring the country beyond the familiar expat routes, from the Carpathians to the Danube Delta and Black Sea coast.",
    },
    {
      number: 5,
      title: "Budgeting and Finances in Romania",
      strapline: "Managing Costs, Taxes, and Banking in Your New Home",
      excerpt:
        "Build a realistic budget in Romanian lei before you move. This chapter walks through typical housing, utilities, groceries, transport, healthcare, and leisure expenses while explaining how costs differ between Bucharest, regional cities, and smaller communities. It also covers opening a bank account, everyday payments, exchange rates, tax residency, and the questions newcomers should discuss with a qualified Romanian tax adviser.",
    },
  ];

  let selectedChapterNumber = $state(1);
  let selectedChapter = $derived(
    chapters.find((chapter) => chapter.number === selectedChapterNumber),
  );

  const selectChapter = (chapter) => {
    selectedChapterNumber = chapter.number;
  };
</script>

<section class="chapter-preview default-margin">
  <h2 class="mb-l">What you're getting</h2>
  <div class="chapter-container">
    <ul>
      {#each chapters as chapter}
        <li>
          <button
            class="chapter-title"
            class:selected-chapter-title={selectedChapterNumber ===
              chapter.number}
            aria-controls={`chapter-info-${chapter.number}`}
            aria-expanded={selectedChapterNumber === chapter.number}
            onclick={() => selectChapter(chapter)}
          >
            <h3>
              Chapter {chapter.number}: {chapter.title}
            </h3>
          </button>
        </li>
      {/each}
    </ul>
    <div class="chapter-info">
      <h3 class="chapter-strapline italic mb-s">
        {selectedChapter.title}
      </h3>
      <p>
        {selectedChapter.excerpt}
      </p>
    </div>
  </div>
</section>

<style>
  .chapter-container {
    display: flex;
    justify-content: space-between;
  }

  .chapter-container ul {
    width: 40%;
  }

  .chapter-info {
    width: 55%;
  }

  .chapter-title {
    border-bottom: 1px solid grey;
    width: 100%;
    display: block;
    padding: 12px;
    text-align: left;
  }

  .selected-chapter-title {
    background-color: #075f66;
    border: none;
    color: white;
    box-shadow:
      0 4px 6px rgba(0, 0, 0, 0.1),
      0 1px 3px rgba(0, 0, 0, 0.08);
  }

  section {
    margin-top: 34px;
    padding: 34px 5% 64px;
  }
</style>
