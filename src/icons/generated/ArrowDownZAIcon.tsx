import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowDownZAIconLight as ArrowDownZAIconLightClassic, ArrowDownZAIconRegular as ArrowDownZAIconRegularClassic, ArrowDownZAIconSolid as ArrowDownZAIconSolidClassic, ArrowDownZAIconThin as ArrowDownZAIconThinClassic } from "../static/classic/a.js";
import { ArrowDownZAIconDefault as ArrowDownZAIconDefaultDuotone, ArrowDownZAIconLight as ArrowDownZAIconLightDuotone, ArrowDownZAIconRegular as ArrowDownZAIconRegularDuotone, ArrowDownZAIconThin as ArrowDownZAIconThinDuotone } from "../static/duotone/a.js";
import { ArrowDownZAIconLight as ArrowDownZAIconLightSharp, ArrowDownZAIconRegular as ArrowDownZAIconRegularSharp, ArrowDownZAIconSolid as ArrowDownZAIconSolidSharp, ArrowDownZAIconThin as ArrowDownZAIconThinSharp } from "../static/sharp/a.js";
import { ArrowDownZAIconLight as ArrowDownZAIconLightSharpDuotone, ArrowDownZAIconRegular as ArrowDownZAIconRegularSharpDuotone, ArrowDownZAIconSolid as ArrowDownZAIconSolidSharpDuotone, ArrowDownZAIconThin as ArrowDownZAIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowDownZAIconLightClassic,
    "regular": ArrowDownZAIconRegularClassic,
    "solid": ArrowDownZAIconSolidClassic,
    "thin": ArrowDownZAIconThinClassic,
  },
  "duotone": {
    "default": ArrowDownZAIconDefaultDuotone,
    "light": ArrowDownZAIconLightDuotone,
    "regular": ArrowDownZAIconRegularDuotone,
    "thin": ArrowDownZAIconThinDuotone,
  },
  "sharp": {
    "light": ArrowDownZAIconLightSharp,
    "regular": ArrowDownZAIconRegularSharp,
    "solid": ArrowDownZAIconSolidSharp,
    "thin": ArrowDownZAIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowDownZAIconLightSharpDuotone,
    "regular": ArrowDownZAIconRegularSharpDuotone,
    "solid": ArrowDownZAIconSolidSharpDuotone,
    "thin": ArrowDownZAIconThinSharpDuotone,
  },
};

export const ArrowDownZAIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
