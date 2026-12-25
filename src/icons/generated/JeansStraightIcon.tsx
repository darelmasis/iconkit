import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { JeansStraightIconLight as JeansStraightIconLightClassic, JeansStraightIconRegular as JeansStraightIconRegularClassic, JeansStraightIconSolid as JeansStraightIconSolidClassic, JeansStraightIconThin as JeansStraightIconThinClassic } from "../static/classic/j.js";
import { JeansStraightIconDefault as JeansStraightIconDefaultDuotone, JeansStraightIconLight as JeansStraightIconLightDuotone, JeansStraightIconRegular as JeansStraightIconRegularDuotone, JeansStraightIconThin as JeansStraightIconThinDuotone } from "../static/duotone/j.js";
import { JeansStraightIconLight as JeansStraightIconLightSharp, JeansStraightIconRegular as JeansStraightIconRegularSharp, JeansStraightIconSolid as JeansStraightIconSolidSharp, JeansStraightIconThin as JeansStraightIconThinSharp } from "../static/sharp/j.js";
import { JeansStraightIconLight as JeansStraightIconLightSharpDuotone, JeansStraightIconRegular as JeansStraightIconRegularSharpDuotone, JeansStraightIconSolid as JeansStraightIconSolidSharpDuotone, JeansStraightIconThin as JeansStraightIconThinSharpDuotone } from "../static/sharp-duotone/j.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": JeansStraightIconLightClassic,
    "regular": JeansStraightIconRegularClassic,
    "solid": JeansStraightIconSolidClassic,
    "thin": JeansStraightIconThinClassic,
  },
  "duotone": {
    "default": JeansStraightIconDefaultDuotone,
    "light": JeansStraightIconLightDuotone,
    "regular": JeansStraightIconRegularDuotone,
    "thin": JeansStraightIconThinDuotone,
  },
  "sharp": {
    "light": JeansStraightIconLightSharp,
    "regular": JeansStraightIconRegularSharp,
    "solid": JeansStraightIconSolidSharp,
    "thin": JeansStraightIconThinSharp,
  },
  "sharp-duotone": {
    "light": JeansStraightIconLightSharpDuotone,
    "regular": JeansStraightIconRegularSharpDuotone,
    "solid": JeansStraightIconSolidSharpDuotone,
    "thin": JeansStraightIconThinSharpDuotone,
  },
};

export const JeansStraightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
