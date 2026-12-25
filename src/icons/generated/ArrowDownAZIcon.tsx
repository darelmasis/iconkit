import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowDownAZIconLight as ArrowDownAZIconLightClassic, ArrowDownAZIconRegular as ArrowDownAZIconRegularClassic, ArrowDownAZIconSolid as ArrowDownAZIconSolidClassic, ArrowDownAZIconThin as ArrowDownAZIconThinClassic } from "../static/classic/a.js";
import { ArrowDownAZIconDefault as ArrowDownAZIconDefaultDuotone, ArrowDownAZIconLight as ArrowDownAZIconLightDuotone, ArrowDownAZIconRegular as ArrowDownAZIconRegularDuotone, ArrowDownAZIconThin as ArrowDownAZIconThinDuotone } from "../static/duotone/a.js";
import { ArrowDownAZIconLight as ArrowDownAZIconLightSharp, ArrowDownAZIconRegular as ArrowDownAZIconRegularSharp, ArrowDownAZIconSolid as ArrowDownAZIconSolidSharp, ArrowDownAZIconThin as ArrowDownAZIconThinSharp } from "../static/sharp/a.js";
import { ArrowDownAZIconLight as ArrowDownAZIconLightSharpDuotone, ArrowDownAZIconRegular as ArrowDownAZIconRegularSharpDuotone, ArrowDownAZIconSolid as ArrowDownAZIconSolidSharpDuotone, ArrowDownAZIconThin as ArrowDownAZIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowDownAZIconLightClassic,
    "regular": ArrowDownAZIconRegularClassic,
    "solid": ArrowDownAZIconSolidClassic,
    "thin": ArrowDownAZIconThinClassic,
  },
  "duotone": {
    "default": ArrowDownAZIconDefaultDuotone,
    "light": ArrowDownAZIconLightDuotone,
    "regular": ArrowDownAZIconRegularDuotone,
    "thin": ArrowDownAZIconThinDuotone,
  },
  "sharp": {
    "light": ArrowDownAZIconLightSharp,
    "regular": ArrowDownAZIconRegularSharp,
    "solid": ArrowDownAZIconSolidSharp,
    "thin": ArrowDownAZIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowDownAZIconLightSharpDuotone,
    "regular": ArrowDownAZIconRegularSharpDuotone,
    "solid": ArrowDownAZIconSolidSharpDuotone,
    "thin": ArrowDownAZIconThinSharpDuotone,
  },
};

export const ArrowDownAZIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
