import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUpZAIconLight as ArrowUpZAIconLightClassic, ArrowUpZAIconRegular as ArrowUpZAIconRegularClassic, ArrowUpZAIconSolid as ArrowUpZAIconSolidClassic, ArrowUpZAIconThin as ArrowUpZAIconThinClassic } from "../static/classic/a.js";
import { ArrowUpZAIconDefault as ArrowUpZAIconDefaultDuotone, ArrowUpZAIconLight as ArrowUpZAIconLightDuotone, ArrowUpZAIconRegular as ArrowUpZAIconRegularDuotone, ArrowUpZAIconThin as ArrowUpZAIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUpZAIconLight as ArrowUpZAIconLightSharp, ArrowUpZAIconRegular as ArrowUpZAIconRegularSharp, ArrowUpZAIconSolid as ArrowUpZAIconSolidSharp, ArrowUpZAIconThin as ArrowUpZAIconThinSharp } from "../static/sharp/a.js";
import { ArrowUpZAIconLight as ArrowUpZAIconLightSharpDuotone, ArrowUpZAIconRegular as ArrowUpZAIconRegularSharpDuotone, ArrowUpZAIconSolid as ArrowUpZAIconSolidSharpDuotone, ArrowUpZAIconThin as ArrowUpZAIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowUpZAIconLightClassic,
    "regular": ArrowUpZAIconRegularClassic,
    "solid": ArrowUpZAIconSolidClassic,
    "thin": ArrowUpZAIconThinClassic,
  },
  "duotone": {
    "default": ArrowUpZAIconDefaultDuotone,
    "light": ArrowUpZAIconLightDuotone,
    "regular": ArrowUpZAIconRegularDuotone,
    "thin": ArrowUpZAIconThinDuotone,
  },
  "sharp": {
    "light": ArrowUpZAIconLightSharp,
    "regular": ArrowUpZAIconRegularSharp,
    "solid": ArrowUpZAIconSolidSharp,
    "thin": ArrowUpZAIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUpZAIconLightSharpDuotone,
    "regular": ArrowUpZAIconRegularSharpDuotone,
    "solid": ArrowUpZAIconSolidSharpDuotone,
    "thin": ArrowUpZAIconThinSharpDuotone,
  },
};

export const ArrowUpZAIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
