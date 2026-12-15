<!-- src/routes/about/+page.svelte

-->

<script lang="ts">
  import Meta from "#lib/components/Meta.svelte";
  import "#lib/styles/about.css";
  import { calculateAge } from "#lib/scripts/about.ts";

  let now = $state(new Date());

  const age = $derived(calculateAge(now));

  $effect(() => {
    const interval = setInterval(() => {
      now = new Date();
    }, 1000);

    return () => clearInterval(interval);
  });
</script>

<Meta
  title="About Me"
  description="Who Ari is: identity, coding, Linux and self-hosting, gaming and music."
/>

<section class="hero">
  <div class="wrap">
    <h1>About Me</h1>
    <p class="subtitle">A glance at who I am</p>
  </div>
</section>

<section class="about">
  <p class="text">
    Heya,<br />
    I&apos;m Ari, a {age.years}-year, {age.months}-month-old developer!<br />
    I am a
    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <span
      class="trans"
      tabindex="0"
      data-tooltip="Transgender, often shortened to trans, is an umbrella term that describes an individual whose gender identity differs from their assigned gender at birth (AGAB). Infants are assigned a sex based on the appearance of their external genitalia, usually only on that basis, and that assignment is recorded on their birth certificate. The birth assignment—generally defaulting to assigned male at birth (AMAB) or assigned female at birth (AFAB)—assumes that the individuals gender identity will correspond to their assigned sex. A persons gender identity—their sense of gender—usually develops when they are very young. The realisation that their gender is different from what they were assigned can occur as early as three years old or in childhood prior to the onset of puberty. It may also happen later in life."
    >
      Transgender,
    </span>
    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <span
      class="nb"
      tabindex="0"
      data-tooltip="Lesbian is a sexual orientation or romantic orientation most often defined as a woman who is attracted to other women, with many variations in definitions. Although lesbians are frequently defined as women who are attracted to women exclusively or solely, they are also defined as women mainly or primarily attracted to women."
    >
      Non-Binary
    </span>
    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <span
      class="lesbian"
      tabindex="0"
      data-tooltip="Lesbian is a sexual orientation or romantic orientation most often defined as a woman who is attracted to other women, with many variations in definitions. Although lesbians are frequently defined as women who are attracted to women exclusively or solely, they are also defined as women mainly or primarily attracted to women."
    >
      Lesbian
    </span>
    Woman from the UK.
  </p>

  <h1 class="sec">Where I work</h1>
  <p class="text">
    I work within a lot of organizations, and this is a full comprehensive list
    of where I currently work, completely voluntarily
  </p>

  <ul class="projects">
    <li>
      <span class="project-name">free-names.org</span>
      A free subdomain service, spanning various domains, so you can kickstart your
      projects!
    </li>
    <li>
      <span class="project-name">WLWDevs</span>
      We operate GayBot, our queer and lovable Discord bot
    </li>
  </ul>

  <h1 class="sec">Gaming</h1>
  <p class="text">
    
  </p>

  <h1 class="sec">Music</h1>
  <p class="text">
    
  </p>
</section>
