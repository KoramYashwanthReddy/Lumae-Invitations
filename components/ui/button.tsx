import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactElement,
  ReactNode,
} from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

type BaseButtonProps = {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
};

type NativeButtonProps = BaseButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    asLink?: false;
  };

type LinkButtonProps = BaseButtonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    asLink: true;
    href: string;
  };

function getButtonClassName(variant: ButtonVariant, className = "") {
  return ["button", `button--${variant}`, className].filter(Boolean).join(" ");
}

export function Button(props: NativeButtonProps): ReactElement;
export function Button(props: LinkButtonProps): ReactElement;
export function Button(
  props: NativeButtonProps | LinkButtonProps,
): ReactElement {
  const { variant = "primary", className = "", children } = props;
  const classNames = getButtonClassName(variant, className);

  if (props.asLink) {
    const { href, ...anchorProps } = props;
    return (
      <Link href={href} className={classNames} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const { asLink: _asLink, ...buttonProps } = props;
  return (
    <button className={classNames} type="button" {...buttonProps}>
      {children}
    </button>
  );
}
