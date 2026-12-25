import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SectionIconLight as SectionIconLightClassic, SectionIconRegular as SectionIconRegularClassic, SectionIconSolid as SectionIconSolidClassic, SectionIconThin as SectionIconThinClassic } from "../static/classic/s.js";
import { SectionIconDefault as SectionIconDefaultDuotone, SectionIconLight as SectionIconLightDuotone, SectionIconRegular as SectionIconRegularDuotone, SectionIconThin as SectionIconThinDuotone } from "../static/duotone/s.js";
import { SectionIconLight as SectionIconLightSharp, SectionIconRegular as SectionIconRegularSharp, SectionIconSolid as SectionIconSolidSharp, SectionIconThin as SectionIconThinSharp } from "../static/sharp/s.js";
import { SectionIconLight as SectionIconLightSharpDuotone, SectionIconRegular as SectionIconRegularSharpDuotone, SectionIconSolid as SectionIconSolidSharpDuotone, SectionIconThin as SectionIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SectionIconLightClassic,
    "regular": SectionIconRegularClassic,
    "solid": SectionIconSolidClassic,
    "thin": SectionIconThinClassic,
  },
  "duotone": {
    "default": SectionIconDefaultDuotone,
    "light": SectionIconLightDuotone,
    "regular": SectionIconRegularDuotone,
    "thin": SectionIconThinDuotone,
  },
  "sharp": {
    "light": SectionIconLightSharp,
    "regular": SectionIconRegularSharp,
    "solid": SectionIconSolidSharp,
    "thin": SectionIconThinSharp,
  },
  "sharp-duotone": {
    "light": SectionIconLightSharpDuotone,
    "regular": SectionIconRegularSharpDuotone,
    "solid": SectionIconSolidSharpDuotone,
    "thin": SectionIconThinSharpDuotone,
  },
};

export const SectionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
