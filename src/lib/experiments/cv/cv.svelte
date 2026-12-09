<script lang="ts">
  import cv_url from "./CV.pdf?url";
  let currentWidth;
</script>

<main
  bind:offsetWidth={currentWidth}
  class="sheet mx-auto w-full max-w-4xl bg-white px-5 py-8 sm:px-12 sm:py-12"
>
  <h1 class="mb-6 text-center text-4xl font-bold">Lorenz Braun</h1>

  <div class="grid gap-6">
    <section aria-labelledby="experience">
      <h2 id="experience" class="mb-3 border-b">Experience</h2>

      <div class="grid gap-5">
        <article class="break-inside-avoid">
          <table class="w-full">
            <thead>
              <tr>
                <th class="pr-3 text-left align-middle">
                  DE-CIX Management GmbH
                </th>
                <th class="text-right align-middle">Frankfurt</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="pr-3 align-middle italic">
                  Master’s Thesis Student
                </td>
                <td
                  class="whitespace-nowrap text-right align-middle tabular-nums"
                >
                  <time datetime="2026-03">03/2026</time> –
                  <time datetime="2026-10">10/2026</time>
                </td>
              </tr>
            </tbody>
          </table>

          <ul class="mt-2 pl-6 list-disc">
            <li>
              Analyzed BGP data to identify potential network presence near IXP
              facilities
            </li>
            <li>
              Developed a Python pipeline for crawling, processing, and indexing
              unstructured website content
            </li>
            <li>
              Implemented and evaluated a RAG pipeline and an LLM agent for
              information extraction
            </li>
          </ul>
        </article>

        <article class="break-inside-avoid">
          <table class="w-full">
            <thead>
              <tr>
                <th class="pr-3 text-left align-middle">Fraunhofer IOSB</th>
                <th class="text-right align-middle">Karlsruhe</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="pr-3 align-middle italic">
                  Bachelor’s Thesis Student
                </td>
                <td
                  class="whitespace-nowrap text-right align-middle tabular-nums"
                >
                  <time datetime="2024-04">04/2024</time> –
                  <time datetime="2024-08">08/2024</time>
                </td>
              </tr>
            </tbody>
          </table>

          <ul class="mt-2 pl-6 list-disc">
            <li>
              Developed a pipeline to generate five anonymized versions of a
              dataset
            </li>
            <li>
              Trained and evaluated deep learning models for 2D pose estimation
              and person detection
            </li>
            <li>
              Implemented custom metrics to evaluate the impact of anonymization
              on model performance
            </li>
          </ul>
        </article>

        <article class="break-inside-avoid">
          <table class="w-full">
            <thead>
              <tr>
                <th class="pr-3 text-left align-middle">Fraunhofer IOSB</th>
                <th class="text-right align-middle">Karlsruhe</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="pr-3 align-middle italic">
                  Intern – Deep Learning &amp; Machine Vision
                </td>
                <td
                  class="whitespace-nowrap text-right align-middle tabular-nums"
                >
                  <time datetime="2023-03">03/2023</time> –
                  <time datetime="2023-08">08/2023</time>
                </td>
              </tr>
            </tbody>
          </table>

          <ul class="mt-2 pl-6 list-disc">
            <li>
              Developed software components integrating object detection and
              human pose estimation models
            </li>
            <li>
              Set up and documented containerized development environments
            </li>
          </ul>
        </article>

        <article class="break-inside-avoid">
          <table class="w-full">
            <thead>
              <tr>
                <th class="pr-3 text-left align-middle">Syntactix GmbH</th>
                <th class="text-right align-middle">Friedrichsdorf</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="pr-3 align-middle italic">
                  IT Specialist Apprentice – Application Development
                </td>
                <td
                  class="whitespace-nowrap text-right align-middle tabular-nums"
                >
                  <time datetime="2018-08">08/2018</time> –
                  <time datetime="2021-01">01/2021</time>
                </td>
              </tr>
            </tbody>
          </table>

          <ul class="mt-2 pl-6 list-disc">
            <li>
              Developed ERP modules, including data models, business logic, and
              user interface layouts
            </li>
            <li>
              Implemented a migration tool to transform legacy data for a new
              software system
            </li>
          </ul>
        </article>
      </div>
    </section>

    <section aria-labelledby="education">
      <h2 id="education" class="mb-3 border-b">Education</h2>

      <div class="grid gap-5">
        <article class="break-inside-avoid">
          <table class="w-full">
            <thead>
              <tr>
                <th class="pr-3 text-left align-middle">
                  Karlsruhe University of Applied Sciences
                </th>
                <th class="text-right align-middle">Karlsruhe</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="pr-3 align-middle italic">
                  M.Sc. Computer Science – Software &amp; Systems Engineering
                </td>
                <td
                  class="whitespace-nowrap text-right align-middle tabular-nums"
                >
                  <time datetime="2024-09">09/2024</time> –
                  <time datetime="2026-10">10/2026</time>
                </td>
              </tr>
            </tbody>
          </table>
        </article>

        <article class="break-inside-avoid">
          <table class="w-full">
            <thead>
              <tr>
                <th class="pr-3 text-left align-middle">
                  Karlsruhe University of Applied Sciences
                </th>
                <th class="text-right align-middle">Karlsruhe</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="pr-3 align-middle italic">
                  B.Sc. Computer Science – Grade: 1.3
                </td>
                <td
                  class="whitespace-nowrap text-right align-middle tabular-nums"
                >
                  <time datetime="2021-03">03/2021</time> –
                  <time datetime="2024-08">08/2024</time>
                </td>
              </tr>
            </tbody>
          </table>
        </article>
      </div>
    </section>

    <section aria-labelledby="publications">
      <h2 id="publications" class="mb-3 border-b">Publications</h2>

      <p>
        <strong>Lorenz Braun</strong>, Pascal Hennen, and Matthias Wichtlhuber.
        “You Guys Are Still Crawling? RAG vs. Agents for Unstructured Network
        Data Extraction.” Submitted to the ACM Internet Measurement Conference
        (IMC 2027).
      </p>
    </section>

    <section aria-labelledby="teaching-experience">
      <h2 id="teaching-experience" class="mb-3 border-b">
        Teaching Experience
      </h2>

      <article class="break-inside-avoid">
        <table class="w-full">
          <thead>
            <tr>
              <th class="pr-3 text-left align-middle">
                Karlsruhe University of Applied Sciences
              </th>
              <th class="text-right align-middle">Karlsruhe</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="pr-3 align-middle italic">
                Student Tutor – Java Application Development
              </td>
              <td
                class="whitespace-nowrap text-right align-middle tabular-nums"
              >
                <time datetime="2022-03">03/2022</time> –
                <time datetime="2023-03">03/2023</time>
              </td>
            </tr>
          </tbody>
        </table>

          <ul class="mt-2 pl-6 list-disc">
          <li>
            Reviewed Java assignments and helped students understand and improve
            their solutions
          </li>
          <li>
            Designed and ran a Java course using exploratory exercises to
            introduce software design patterns
          </li>
        </ul>
      </article>
    </section>

    <section aria-labelledby="skills-interests">
      <h2 id="skills-interests" class="mb-3 border-b">
        Skills &amp; Interests
      </h2>

      <dl class="grid gap-1">
        <div>
          <dt class="inline font-bold">Languages:</dt>
          <dd class="inline">German (native), English (fluent)</dd>
        </div>
        <div>
          <dt class="inline font-bold">Technical:</dt>
          <dd class="inline">
            Python (Pandas, NumPy, PyTorch, OpenCV), C, C++, Java, JavaScript,
            TypeScript (Svelte), SQL
          </dd>
        </div>
        <div>
          <dt class="inline font-bold">Tools &amp; Practices:</dt>
          <dd class="inline">Scrum, Git, Docker, Linux, LaTeX</dd>
        </div>
        <div>
          <dt class="inline font-bold">Interests:</dt>
          <dd class="inline">
            Mountain biking, running, motorcycling, learning Spanish, technical
            tinkering
          </dd>
        </div>
      </dl>
    </section>
  </div>
</main>

<style>
  @import "../../components/ui95/assets/ui95.css";
</style>
