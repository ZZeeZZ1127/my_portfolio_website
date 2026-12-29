import { MDXRemote } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import remarkGfm from "remark-gfm";
import styles from "./prose.module.css";

const components = {
  // The post's title is the page's h1.
  h1: (props: React.ComponentProps<"h2">) => <h2 {...props} />,
  table: (props: React.ComponentProps<"table">) => (
    <div className={styles.table} tabIndex={0} role="region" aria-label="Table"><table {...props} /></div>
  ),
  pre: (props: React.ComponentProps<"pre"> & { "data-language"?: string }) => {
    const language = props["data-language"];
    return (
      <div className={styles.code}>
        {language && language !== "plaintext" && <span>{language}</span>}
        <pre {...props} tabIndex={0} />
      </div>
    );
  },
};

export default function PostBody({ source }: { source: string }) {
  return (
    <div className={styles.prose}>
      <MDXRemote
        source={source}
        components={components}
        options={{
          mdxOptions: {
            remarkPlugins: [remarkGfm],
            rehypePlugins: [[rehypePrettyCode, { theme: { dark: "github-dark", light: "github-light" }, keepBackground: false }]],
          },
        }}
      />
    </div>
  );
}
