import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BroccoliIconLight as BroccoliIconLightClassic, BroccoliIconRegular as BroccoliIconRegularClassic, BroccoliIconSolid as BroccoliIconSolidClassic, BroccoliIconThin as BroccoliIconThinClassic } from "../static/classic/b.js";
import { BroccoliIconDefault as BroccoliIconDefaultDuotone, BroccoliIconLight as BroccoliIconLightDuotone, BroccoliIconRegular as BroccoliIconRegularDuotone, BroccoliIconThin as BroccoliIconThinDuotone } from "../static/duotone/b.js";
import { BroccoliIconLight as BroccoliIconLightSharp, BroccoliIconRegular as BroccoliIconRegularSharp, BroccoliIconSolid as BroccoliIconSolidSharp, BroccoliIconThin as BroccoliIconThinSharp } from "../static/sharp/b.js";
import { BroccoliIconLight as BroccoliIconLightSharpDuotone, BroccoliIconRegular as BroccoliIconRegularSharpDuotone, BroccoliIconSolid as BroccoliIconSolidSharpDuotone, BroccoliIconThin as BroccoliIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BroccoliIconLightClassic,
    "regular": BroccoliIconRegularClassic,
    "solid": BroccoliIconSolidClassic,
    "thin": BroccoliIconThinClassic,
  },
  "duotone": {
    "default": BroccoliIconDefaultDuotone,
    "light": BroccoliIconLightDuotone,
    "regular": BroccoliIconRegularDuotone,
    "thin": BroccoliIconThinDuotone,
  },
  "sharp": {
    "light": BroccoliIconLightSharp,
    "regular": BroccoliIconRegularSharp,
    "solid": BroccoliIconSolidSharp,
    "thin": BroccoliIconThinSharp,
  },
  "sharp-duotone": {
    "light": BroccoliIconLightSharpDuotone,
    "regular": BroccoliIconRegularSharpDuotone,
    "solid": BroccoliIconSolidSharpDuotone,
    "thin": BroccoliIconThinSharpDuotone,
  },
};

export const BroccoliIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
