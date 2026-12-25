import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SnakeIconLight as SnakeIconLightClassic, SnakeIconRegular as SnakeIconRegularClassic, SnakeIconSolid as SnakeIconSolidClassic, SnakeIconThin as SnakeIconThinClassic } from "../static/classic/s.js";
import { SnakeIconDefault as SnakeIconDefaultDuotone, SnakeIconLight as SnakeIconLightDuotone, SnakeIconRegular as SnakeIconRegularDuotone, SnakeIconThin as SnakeIconThinDuotone } from "../static/duotone/s.js";
import { SnakeIconLight as SnakeIconLightSharp, SnakeIconRegular as SnakeIconRegularSharp, SnakeIconSolid as SnakeIconSolidSharp, SnakeIconThin as SnakeIconThinSharp } from "../static/sharp/s.js";
import { SnakeIconLight as SnakeIconLightSharpDuotone, SnakeIconRegular as SnakeIconRegularSharpDuotone, SnakeIconSolid as SnakeIconSolidSharpDuotone, SnakeIconThin as SnakeIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SnakeIconLightClassic,
    "regular": SnakeIconRegularClassic,
    "solid": SnakeIconSolidClassic,
    "thin": SnakeIconThinClassic,
  },
  "duotone": {
    "default": SnakeIconDefaultDuotone,
    "light": SnakeIconLightDuotone,
    "regular": SnakeIconRegularDuotone,
    "thin": SnakeIconThinDuotone,
  },
  "sharp": {
    "light": SnakeIconLightSharp,
    "regular": SnakeIconRegularSharp,
    "solid": SnakeIconSolidSharp,
    "thin": SnakeIconThinSharp,
  },
  "sharp-duotone": {
    "light": SnakeIconLightSharpDuotone,
    "regular": SnakeIconRegularSharpDuotone,
    "solid": SnakeIconSolidSharpDuotone,
    "thin": SnakeIconThinSharpDuotone,
  },
};

export const SnakeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
