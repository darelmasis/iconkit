import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUpLongIconLight as ArrowUpLongIconLightClassic, ArrowUpLongIconRegular as ArrowUpLongIconRegularClassic, ArrowUpLongIconSolid as ArrowUpLongIconSolidClassic, ArrowUpLongIconThin as ArrowUpLongIconThinClassic } from "../static/classic/a.js";
import { ArrowUpLongIconDefault as ArrowUpLongIconDefaultDuotone, ArrowUpLongIconLight as ArrowUpLongIconLightDuotone, ArrowUpLongIconRegular as ArrowUpLongIconRegularDuotone, ArrowUpLongIconThin as ArrowUpLongIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUpLongIconLight as ArrowUpLongIconLightSharp, ArrowUpLongIconRegular as ArrowUpLongIconRegularSharp, ArrowUpLongIconSolid as ArrowUpLongIconSolidSharp, ArrowUpLongIconThin as ArrowUpLongIconThinSharp } from "../static/sharp/a.js";
import { ArrowUpLongIconLight as ArrowUpLongIconLightSharpDuotone, ArrowUpLongIconRegular as ArrowUpLongIconRegularSharpDuotone, ArrowUpLongIconSolid as ArrowUpLongIconSolidSharpDuotone, ArrowUpLongIconThin as ArrowUpLongIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowUpLongIconLightClassic,
    "regular": ArrowUpLongIconRegularClassic,
    "solid": ArrowUpLongIconSolidClassic,
    "thin": ArrowUpLongIconThinClassic,
  },
  "duotone": {
    "default": ArrowUpLongIconDefaultDuotone,
    "light": ArrowUpLongIconLightDuotone,
    "regular": ArrowUpLongIconRegularDuotone,
    "thin": ArrowUpLongIconThinDuotone,
  },
  "sharp": {
    "light": ArrowUpLongIconLightSharp,
    "regular": ArrowUpLongIconRegularSharp,
    "solid": ArrowUpLongIconSolidSharp,
    "thin": ArrowUpLongIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUpLongIconLightSharpDuotone,
    "regular": ArrowUpLongIconRegularSharpDuotone,
    "solid": ArrowUpLongIconSolidSharpDuotone,
    "thin": ArrowUpLongIconThinSharpDuotone,
  },
};

export const ArrowUpLongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
