import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SaxHotIconLight as SaxHotIconLightClassic, SaxHotIconRegular as SaxHotIconRegularClassic, SaxHotIconSolid as SaxHotIconSolidClassic, SaxHotIconThin as SaxHotIconThinClassic } from "../static/classic/s.js";
import { SaxHotIconDefault as SaxHotIconDefaultDuotone, SaxHotIconLight as SaxHotIconLightDuotone, SaxHotIconRegular as SaxHotIconRegularDuotone, SaxHotIconThin as SaxHotIconThinDuotone } from "../static/duotone/s.js";
import { SaxHotIconLight as SaxHotIconLightSharp, SaxHotIconRegular as SaxHotIconRegularSharp, SaxHotIconSolid as SaxHotIconSolidSharp, SaxHotIconThin as SaxHotIconThinSharp } from "../static/sharp/s.js";
import { SaxHotIconLight as SaxHotIconLightSharpDuotone, SaxHotIconRegular as SaxHotIconRegularSharpDuotone, SaxHotIconSolid as SaxHotIconSolidSharpDuotone, SaxHotIconThin as SaxHotIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SaxHotIconLightClassic,
    "regular": SaxHotIconRegularClassic,
    "solid": SaxHotIconSolidClassic,
    "thin": SaxHotIconThinClassic,
  },
  "duotone": {
    "default": SaxHotIconDefaultDuotone,
    "light": SaxHotIconLightDuotone,
    "regular": SaxHotIconRegularDuotone,
    "thin": SaxHotIconThinDuotone,
  },
  "sharp": {
    "light": SaxHotIconLightSharp,
    "regular": SaxHotIconRegularSharp,
    "solid": SaxHotIconSolidSharp,
    "thin": SaxHotIconThinSharp,
  },
  "sharp-duotone": {
    "light": SaxHotIconLightSharpDuotone,
    "regular": SaxHotIconRegularSharpDuotone,
    "solid": SaxHotIconSolidSharpDuotone,
    "thin": SaxHotIconThinSharpDuotone,
  },
};

export const SaxHotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
