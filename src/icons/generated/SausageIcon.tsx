import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SausageIconLight as SausageIconLightClassic, SausageIconRegular as SausageIconRegularClassic, SausageIconSolid as SausageIconSolidClassic, SausageIconThin as SausageIconThinClassic } from "../static/classic/s.js";
import { SausageIconDefault as SausageIconDefaultDuotone, SausageIconLight as SausageIconLightDuotone, SausageIconRegular as SausageIconRegularDuotone, SausageIconThin as SausageIconThinDuotone } from "../static/duotone/s.js";
import { SausageIconLight as SausageIconLightSharp, SausageIconRegular as SausageIconRegularSharp, SausageIconSolid as SausageIconSolidSharp, SausageIconThin as SausageIconThinSharp } from "../static/sharp/s.js";
import { SausageIconLight as SausageIconLightSharpDuotone, SausageIconRegular as SausageIconRegularSharpDuotone, SausageIconSolid as SausageIconSolidSharpDuotone, SausageIconThin as SausageIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SausageIconLightClassic,
    "regular": SausageIconRegularClassic,
    "solid": SausageIconSolidClassic,
    "thin": SausageIconThinClassic,
  },
  "duotone": {
    "default": SausageIconDefaultDuotone,
    "light": SausageIconLightDuotone,
    "regular": SausageIconRegularDuotone,
    "thin": SausageIconThinDuotone,
  },
  "sharp": {
    "light": SausageIconLightSharp,
    "regular": SausageIconRegularSharp,
    "solid": SausageIconSolidSharp,
    "thin": SausageIconThinSharp,
  },
  "sharp-duotone": {
    "light": SausageIconLightSharpDuotone,
    "regular": SausageIconRegularSharpDuotone,
    "solid": SausageIconSolidSharpDuotone,
    "thin": SausageIconThinSharpDuotone,
  },
};

export const SausageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
