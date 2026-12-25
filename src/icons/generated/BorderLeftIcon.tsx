import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BorderLeftIconLight as BorderLeftIconLightClassic, BorderLeftIconRegular as BorderLeftIconRegularClassic, BorderLeftIconSolid as BorderLeftIconSolidClassic, BorderLeftIconThin as BorderLeftIconThinClassic } from "../static/classic/b.js";
import { BorderLeftIconDefault as BorderLeftIconDefaultDuotone, BorderLeftIconLight as BorderLeftIconLightDuotone, BorderLeftIconRegular as BorderLeftIconRegularDuotone, BorderLeftIconThin as BorderLeftIconThinDuotone } from "../static/duotone/b.js";
import { BorderLeftIconLight as BorderLeftIconLightSharp, BorderLeftIconRegular as BorderLeftIconRegularSharp, BorderLeftIconSolid as BorderLeftIconSolidSharp, BorderLeftIconThin as BorderLeftIconThinSharp } from "../static/sharp/b.js";
import { BorderLeftIconLight as BorderLeftIconLightSharpDuotone, BorderLeftIconRegular as BorderLeftIconRegularSharpDuotone, BorderLeftIconSolid as BorderLeftIconSolidSharpDuotone, BorderLeftIconThin as BorderLeftIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BorderLeftIconLightClassic,
    "regular": BorderLeftIconRegularClassic,
    "solid": BorderLeftIconSolidClassic,
    "thin": BorderLeftIconThinClassic,
  },
  "duotone": {
    "default": BorderLeftIconDefaultDuotone,
    "light": BorderLeftIconLightDuotone,
    "regular": BorderLeftIconRegularDuotone,
    "thin": BorderLeftIconThinDuotone,
  },
  "sharp": {
    "light": BorderLeftIconLightSharp,
    "regular": BorderLeftIconRegularSharp,
    "solid": BorderLeftIconSolidSharp,
    "thin": BorderLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": BorderLeftIconLightSharpDuotone,
    "regular": BorderLeftIconRegularSharpDuotone,
    "solid": BorderLeftIconSolidSharpDuotone,
    "thin": BorderLeftIconThinSharpDuotone,
  },
};

export const BorderLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
