// Whose portfolio this is. The pages, the tab titles and the footer read it from here.

type Profile = {
  name: string;
  title: string;
  /** The one line under the title on the home page. */
  line: string;
  github: string;
  /** A contact that isn't decided yet is null, and its link isn't shown. */
  email: string | null;
  /** The PDF is copied to the server, never committed: this repository is public. */
  resume: string | null;
};

export const OWNER: Profile = {
  name: "Carl Castillo",
  title: "Sr Systems/Cloud Engineer",
  line: "Three systems I design, build and run on one server.",
  github: "https://github.com/senorezi",
  email: null,
  resume: null,
};
