interface IPagePlaceholderProps {
  title: string;
  description?: string;
}

const PagePlaceholder = ({
  title,
  description = "This page is being prepared.",
}: IPagePlaceholderProps) => {
  return (
    <div className="flex min-h-[350px] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-2xl font-bold text-foreground">{title}</h1>
      <p className="mt-2 text-sm text-text-secondary">{description}</p>
    </div>
  );
};

export default PagePlaceholder;