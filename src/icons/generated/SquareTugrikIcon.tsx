import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareTugrikIconLight as SquareTugrikIconLightClassic, SquareTugrikIconRegular as SquareTugrikIconRegularClassic, SquareTugrikIconSolid as SquareTugrikIconSolidClassic, SquareTugrikIconThin as SquareTugrikIconThinClassic } from "../static/classic/s.js";
import { SquareTugrikIconDefault as SquareTugrikIconDefaultDuotone, SquareTugrikIconLight as SquareTugrikIconLightDuotone, SquareTugrikIconRegular as SquareTugrikIconRegularDuotone, SquareTugrikIconThin as SquareTugrikIconThinDuotone } from "../static/duotone/s.js";
import { SquareTugrikIconLight as SquareTugrikIconLightSharp, SquareTugrikIconRegular as SquareTugrikIconRegularSharp, SquareTugrikIconSolid as SquareTugrikIconSolidSharp, SquareTugrikIconThin as SquareTugrikIconThinSharp } from "../static/sharp/s.js";
import { SquareTugrikIconLight as SquareTugrikIconLightSharpDuotone, SquareTugrikIconRegular as SquareTugrikIconRegularSharpDuotone, SquareTugrikIconSolid as SquareTugrikIconSolidSharpDuotone, SquareTugrikIconThin as SquareTugrikIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareTugrikIconLightClassic,
    "regular": SquareTugrikIconRegularClassic,
    "solid": SquareTugrikIconSolidClassic,
    "thin": SquareTugrikIconThinClassic,
  },
  "duotone": {
    "default": SquareTugrikIconDefaultDuotone,
    "light": SquareTugrikIconLightDuotone,
    "regular": SquareTugrikIconRegularDuotone,
    "thin": SquareTugrikIconThinDuotone,
  },
  "sharp": {
    "light": SquareTugrikIconLightSharp,
    "regular": SquareTugrikIconRegularSharp,
    "solid": SquareTugrikIconSolidSharp,
    "thin": SquareTugrikIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareTugrikIconLightSharpDuotone,
    "regular": SquareTugrikIconRegularSharpDuotone,
    "solid": SquareTugrikIconSolidSharpDuotone,
    "thin": SquareTugrikIconThinSharpDuotone,
  },
};

export const SquareTugrikIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
