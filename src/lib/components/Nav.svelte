<script lang="ts">
  import { onMount } from 'svelte';

  const sections = [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'publications', label: 'Publications' },
    { id: 'timeline', label: 'Timeline' },
    { id: 'contact', label: 'Contact' }
  ];
  const desktopPrimary = sections.slice(0, 4);
  const desktopSecondary = [
    { id: 'timeline', label: 'Education & Research' },
    { id: 'contact', label: 'Contact' }
  ];

  let activeSection = $state('');

  function scrollToSection(e: MouseEvent, id: string) {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  onMount(() => {
    function updateActiveSection() {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 20) {
        activeSection = sections[sections.length - 1].id;
        return;
      }

      const scrollTop = window.scrollY + 120;
      let current = sections[0].id;

      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el && el.offsetTop <= scrollTop) {
          current = section.id;
        }
      }

      activeSection = current;
    }

    window.addEventListener('scroll', updateActiveSection, { passive: true });
    updateActiveSection();

    return () => window.removeEventListener('scroll', updateActiveSection);
  });
</script>

<nav class="nav" aria-label="Main navigation">
  <div class="desktop-nav">
    <ul class="nav-links">
      {#each desktopPrimary as section}
        <li>
          <a
            href="#{section.id}"
            class="nav-link"
            class:active={activeSection === section.id}
            onclick={(e) => scrollToSection(e, section.id)}
          >
            {section.label}
          </a>
        </li>
      {/each}
    </ul>
    <ul class="nav-links nav-links-secondary">
      {#each desktopSecondary as section}
        <li>
          <a
            href="#{section.id}"
            class="nav-link"
            class:active={activeSection === section.id}
            onclick={(e) => scrollToSection(e, section.id)}
          >
            {section.label}
          </a>
        </li>
      {/each}
    </ul>
  </div>
</nav>

<style>
  .nav {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding: var(--space-sm) var(--space-lg);
    background: transparent;
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }

  .nav-links {
    display: flex;
    list-style: none;
    gap: 0.8rem;
    justify-content: flex-end;
  }

  .desktop-nav {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.1rem;
  }

  .nav-links-secondary {
    gap: 0.9rem;
  }

  .nav-link {
    color: #aeaeae;
    text-decoration: none;
    font-size: 0.98rem;
    padding: 0.05rem var(--space-xs);
    border-radius: 4px;
    transition: color 0.2s ease;
    min-height: 20px;
    display: inline-flex;
    align-items: center;
    text-transform: uppercase;
    letter-spacing: 0.02em;
    font-weight: 700;
  }

  .nav-link:hover {
    color: var(--color-text-primary);
  }

  .nav-link.active {
    color: var(--color-accent);
  }

  @media (max-width: 767px) {
    /*
     * Profile icons live in Hero as fixed floating-links (matches desktop).
     * Hide this bar so they are not duplicated in the header strip.
     */
    .nav {
      display: none;
    }
  }
</style>
