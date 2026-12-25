import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BarProgressThreeQuartersIconLight as BarProgressThreeQuartersIconLightClassic, BarProgressThreeQuartersIconRegular as BarProgressThreeQuartersIconRegularClassic, BarProgressThreeQuartersIconSolid as BarProgressThreeQuartersIconSolidClassic, BarProgressThreeQuartersIconThin as BarProgressThreeQuartersIconThinClassic } from "../static/classic/b.js";
import { BarProgressThreeQuartersIconDefault as BarProgressThreeQuartersIconDefaultDuotone, BarProgressThreeQuartersIconLight as BarProgressThreeQuartersIconLightDuotone, BarProgressThreeQuartersIconRegular as BarProgressThreeQuartersIconRegularDuotone, BarProgressThreeQuartersIconThin as BarProgressThreeQuartersIconThinDuotone } from "../static/duotone/b.js";
import { BarProgressThreeQuartersIconLight as BarProgressThreeQuartersIconLightSharp, BarProgressThreeQuartersIconRegular as BarProgressThreeQuartersIconRegularSharp, BarProgressThreeQuartersIconSolid as BarProgressThreeQuartersIconSolidSharp, BarProgressThreeQuartersIconThin as BarProgressThreeQuartersIconThinSharp } from "../static/sharp/b.js";
import { BarProgressThreeQuartersIconLight as BarProgressThreeQuartersIconLightSharpDuotone, BarProgressThreeQuartersIconRegular as BarProgressThreeQuartersIconRegularSharpDuotone, BarProgressThreeQuartersIconSolid as BarProgressThreeQuartersIconSolidSharpDuotone, BarProgressThreeQuartersIconThin as BarProgressThreeQuartersIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BarProgressThreeQuartersIconLightClassic,
    "regular": BarProgressThreeQuartersIconRegularClassic,
    "solid": BarProgressThreeQuartersIconSolidClassic,
    "thin": BarProgressThreeQuartersIconThinClassic,
  },
  "duotone": {
    "default": BarProgressThreeQuartersIconDefaultDuotone,
    "light": BarProgressThreeQuartersIconLightDuotone,
    "regular": BarProgressThreeQuartersIconRegularDuotone,
    "thin": BarProgressThreeQuartersIconThinDuotone,
  },
  "sharp": {
    "light": BarProgressThreeQuartersIconLightSharp,
    "regular": BarProgressThreeQuartersIconRegularSharp,
    "solid": BarProgressThreeQuartersIconSolidSharp,
    "thin": BarProgressThreeQuartersIconThinSharp,
  },
  "sharp-duotone": {
    "light": BarProgressThreeQuartersIconLightSharpDuotone,
    "regular": BarProgressThreeQuartersIconRegularSharpDuotone,
    "solid": BarProgressThreeQuartersIconSolidSharpDuotone,
    "thin": BarProgressThreeQuartersIconThinSharpDuotone,
  },
};

export const BarProgressThreeQuartersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
