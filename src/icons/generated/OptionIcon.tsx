import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { OptionIconLight as OptionIconLightClassic, OptionIconRegular as OptionIconRegularClassic, OptionIconSolid as OptionIconSolidClassic, OptionIconThin as OptionIconThinClassic } from "../static/classic/o.js";
import { OptionIconDefault as OptionIconDefaultDuotone, OptionIconLight as OptionIconLightDuotone, OptionIconRegular as OptionIconRegularDuotone, OptionIconThin as OptionIconThinDuotone } from "../static/duotone/o.js";
import { OptionIconLight as OptionIconLightSharp, OptionIconRegular as OptionIconRegularSharp, OptionIconSolid as OptionIconSolidSharp, OptionIconThin as OptionIconThinSharp } from "../static/sharp/o.js";
import { OptionIconLight as OptionIconLightSharpDuotone, OptionIconRegular as OptionIconRegularSharpDuotone, OptionIconSolid as OptionIconSolidSharpDuotone, OptionIconThin as OptionIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": OptionIconLightClassic,
    "regular": OptionIconRegularClassic,
    "solid": OptionIconSolidClassic,
    "thin": OptionIconThinClassic,
  },
  "duotone": {
    "default": OptionIconDefaultDuotone,
    "light": OptionIconLightDuotone,
    "regular": OptionIconRegularDuotone,
    "thin": OptionIconThinDuotone,
  },
  "sharp": {
    "light": OptionIconLightSharp,
    "regular": OptionIconRegularSharp,
    "solid": OptionIconSolidSharp,
    "thin": OptionIconThinSharp,
  },
  "sharp-duotone": {
    "light": OptionIconLightSharpDuotone,
    "regular": OptionIconRegularSharpDuotone,
    "solid": OptionIconSolidSharpDuotone,
    "thin": OptionIconThinSharpDuotone,
  },
};

export const OptionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
