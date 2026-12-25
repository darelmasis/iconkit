import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BowArcheryIconLight as BowArcheryIconLightClassic, BowArcheryIconRegular as BowArcheryIconRegularClassic, BowArcheryIconSolid as BowArcheryIconSolidClassic, BowArcheryIconThin as BowArcheryIconThinClassic } from "../static/classic/b.js";
import { BowArcheryIconDefault as BowArcheryIconDefaultDuotone, BowArcheryIconLight as BowArcheryIconLightDuotone, BowArcheryIconRegular as BowArcheryIconRegularDuotone, BowArcheryIconThin as BowArcheryIconThinDuotone } from "../static/duotone/b.js";
import { BowArcheryIconLight as BowArcheryIconLightSharp, BowArcheryIconRegular as BowArcheryIconRegularSharp, BowArcheryIconSolid as BowArcheryIconSolidSharp, BowArcheryIconThin as BowArcheryIconThinSharp } from "../static/sharp/b.js";
import { BowArcheryIconLight as BowArcheryIconLightSharpDuotone, BowArcheryIconRegular as BowArcheryIconRegularSharpDuotone, BowArcheryIconSolid as BowArcheryIconSolidSharpDuotone, BowArcheryIconThin as BowArcheryIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BowArcheryIconLightClassic,
    "regular": BowArcheryIconRegularClassic,
    "solid": BowArcheryIconSolidClassic,
    "thin": BowArcheryIconThinClassic,
  },
  "duotone": {
    "default": BowArcheryIconDefaultDuotone,
    "light": BowArcheryIconLightDuotone,
    "regular": BowArcheryIconRegularDuotone,
    "thin": BowArcheryIconThinDuotone,
  },
  "sharp": {
    "light": BowArcheryIconLightSharp,
    "regular": BowArcheryIconRegularSharp,
    "solid": BowArcheryIconSolidSharp,
    "thin": BowArcheryIconThinSharp,
  },
  "sharp-duotone": {
    "light": BowArcheryIconLightSharpDuotone,
    "regular": BowArcheryIconRegularSharpDuotone,
    "solid": BowArcheryIconSolidSharpDuotone,
    "thin": BowArcheryIconThinSharpDuotone,
  },
};

export const BowArcheryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
