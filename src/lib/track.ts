// Click names recorded by Umami (put in data-umami-event). The Backstage Console app groups them by the
// "Project: ", "Links page: " and "Link: " at the start. Umami allows 50 characters.
export const projectClick = (title: string, to: "site" | "source") => {
  const end = ` (${to})`;
  return `Project: ${title}`.slice(0, 50 - end.length) + end;
};

export const linkClick = (label: string) => `Link: ${label}`.slice(0, 50);

// Buttons on /links, kept apart from the same links elsewhere on the site
export const linksPageClick = (label: string) => `Links page: ${label}`.slice(0, 50);
