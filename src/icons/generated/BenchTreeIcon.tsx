import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BenchTreeIconLight as BenchTreeIconLightClassic, BenchTreeIconRegular as BenchTreeIconRegularClassic, BenchTreeIconSolid as BenchTreeIconSolidClassic, BenchTreeIconThin as BenchTreeIconThinClassic } from "../static/classic/b.js";
import { BenchTreeIconDefault as BenchTreeIconDefaultDuotone, BenchTreeIconLight as BenchTreeIconLightDuotone, BenchTreeIconRegular as BenchTreeIconRegularDuotone, BenchTreeIconThin as BenchTreeIconThinDuotone } from "../static/duotone/b.js";
import { BenchTreeIconLight as BenchTreeIconLightSharp, BenchTreeIconRegular as BenchTreeIconRegularSharp, BenchTreeIconSolid as BenchTreeIconSolidSharp, BenchTreeIconThin as BenchTreeIconThinSharp } from "../static/sharp/b.js";
import { BenchTreeIconLight as BenchTreeIconLightSharpDuotone, BenchTreeIconRegular as BenchTreeIconRegularSharpDuotone, BenchTreeIconSolid as BenchTreeIconSolidSharpDuotone, BenchTreeIconThin as BenchTreeIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BenchTreeIconLightClassic,
    "regular": BenchTreeIconRegularClassic,
    "solid": BenchTreeIconSolidClassic,
    "thin": BenchTreeIconThinClassic,
  },
  "duotone": {
    "default": BenchTreeIconDefaultDuotone,
    "light": BenchTreeIconLightDuotone,
    "regular": BenchTreeIconRegularDuotone,
    "thin": BenchTreeIconThinDuotone,
  },
  "sharp": {
    "light": BenchTreeIconLightSharp,
    "regular": BenchTreeIconRegularSharp,
    "solid": BenchTreeIconSolidSharp,
    "thin": BenchTreeIconThinSharp,
  },
  "sharp-duotone": {
    "light": BenchTreeIconLightSharpDuotone,
    "regular": BenchTreeIconRegularSharpDuotone,
    "solid": BenchTreeIconSolidSharpDuotone,
    "thin": BenchTreeIconThinSharpDuotone,
  },
};

export const BenchTreeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
