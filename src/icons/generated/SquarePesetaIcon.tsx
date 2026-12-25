import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquarePesetaIconLight as SquarePesetaIconLightClassic, SquarePesetaIconRegular as SquarePesetaIconRegularClassic, SquarePesetaIconSolid as SquarePesetaIconSolidClassic, SquarePesetaIconThin as SquarePesetaIconThinClassic } from "../static/classic/s.js";
import { SquarePesetaIconDefault as SquarePesetaIconDefaultDuotone, SquarePesetaIconLight as SquarePesetaIconLightDuotone, SquarePesetaIconRegular as SquarePesetaIconRegularDuotone, SquarePesetaIconThin as SquarePesetaIconThinDuotone } from "../static/duotone/s.js";
import { SquarePesetaIconLight as SquarePesetaIconLightSharp, SquarePesetaIconRegular as SquarePesetaIconRegularSharp, SquarePesetaIconSolid as SquarePesetaIconSolidSharp, SquarePesetaIconThin as SquarePesetaIconThinSharp } from "../static/sharp/s.js";
import { SquarePesetaIconLight as SquarePesetaIconLightSharpDuotone, SquarePesetaIconRegular as SquarePesetaIconRegularSharpDuotone, SquarePesetaIconSolid as SquarePesetaIconSolidSharpDuotone, SquarePesetaIconThin as SquarePesetaIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquarePesetaIconLightClassic,
    "regular": SquarePesetaIconRegularClassic,
    "solid": SquarePesetaIconSolidClassic,
    "thin": SquarePesetaIconThinClassic,
  },
  "duotone": {
    "default": SquarePesetaIconDefaultDuotone,
    "light": SquarePesetaIconLightDuotone,
    "regular": SquarePesetaIconRegularDuotone,
    "thin": SquarePesetaIconThinDuotone,
  },
  "sharp": {
    "light": SquarePesetaIconLightSharp,
    "regular": SquarePesetaIconRegularSharp,
    "solid": SquarePesetaIconSolidSharp,
    "thin": SquarePesetaIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquarePesetaIconLightSharpDuotone,
    "regular": SquarePesetaIconRegularSharpDuotone,
    "solid": SquarePesetaIconSolidSharpDuotone,
    "thin": SquarePesetaIconThinSharpDuotone,
  },
};

export const SquarePesetaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
