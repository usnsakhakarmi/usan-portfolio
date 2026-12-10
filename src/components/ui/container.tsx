import { cn } from "@/lib/utils";

type ContainerProps = React.ComponentProps<"div">;

/** Horizontal page gutter and max content width. */
export function Container({ className, ...props }: ContainerProps) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[96rem] px-4 sm:px-8 lg:px-12 2xl:px-16", className)}
      {...props}
    />
  );
}
