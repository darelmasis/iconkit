import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LabelIconLight as LabelIconLightClassic, LabelIconRegular as LabelIconRegularClassic, LabelIconSolid as LabelIconSolidClassic, LabelIconThin as LabelIconThinClassic } from "../static/classic/l.js";
import { LabelIconLight as LabelIconLightDuotone, LabelIconRegular as LabelIconRegularDuotone, LabelIconThin as LabelIconThinDuotone } from "../static/duotone/l.js";
import { LabelIconLight as LabelIconLightSharp, LabelIconRegular as LabelIconRegularSharp, LabelIconSolid as LabelIconSolidSharp, LabelIconThin as LabelIconThinSharp } from "../static/sharp/l.js";
import { LabelIconLight as LabelIconLightSharpDuotone, LabelIconRegular as LabelIconRegularSharpDuotone, LabelIconThin as LabelIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LabelIconLightClassic,
    "regular": LabelIconRegularClassic,
    "solid": LabelIconSolidClassic,
    "thin": LabelIconThinClassic,
  },
  "duotone": {
    "light": LabelIconLightDuotone,
    "regular": LabelIconRegularDuotone,
    "thin": LabelIconThinDuotone,
  },
  "sharp": {
    "light": LabelIconLightSharp,
    "regular": LabelIconRegularSharp,
    "solid": LabelIconSolidSharp,
    "thin": LabelIconThinSharp,
  },
  "sharp-duotone": {
    "light": LabelIconLightSharpDuotone,
    "regular": LabelIconRegularSharpDuotone,
    "thin": LabelIconThinSharpDuotone,
  },
};

export const LabelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
