import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BriefcaseArrowRightIconLight as BriefcaseArrowRightIconLightClassic, BriefcaseArrowRightIconRegular as BriefcaseArrowRightIconRegularClassic, BriefcaseArrowRightIconSolid as BriefcaseArrowRightIconSolidClassic, BriefcaseArrowRightIconThin as BriefcaseArrowRightIconThinClassic } from "../static/classic/b.js";
import { BriefcaseArrowRightIconDefault as BriefcaseArrowRightIconDefaultDuotone, BriefcaseArrowRightIconLight as BriefcaseArrowRightIconLightDuotone, BriefcaseArrowRightIconRegular as BriefcaseArrowRightIconRegularDuotone, BriefcaseArrowRightIconThin as BriefcaseArrowRightIconThinDuotone } from "../static/duotone/b.js";
import { BriefcaseArrowRightIconLight as BriefcaseArrowRightIconLightSharp, BriefcaseArrowRightIconRegular as BriefcaseArrowRightIconRegularSharp, BriefcaseArrowRightIconSolid as BriefcaseArrowRightIconSolidSharp, BriefcaseArrowRightIconThin as BriefcaseArrowRightIconThinSharp } from "../static/sharp/b.js";
import { BriefcaseArrowRightIconLight as BriefcaseArrowRightIconLightSharpDuotone, BriefcaseArrowRightIconRegular as BriefcaseArrowRightIconRegularSharpDuotone, BriefcaseArrowRightIconSolid as BriefcaseArrowRightIconSolidSharpDuotone, BriefcaseArrowRightIconThin as BriefcaseArrowRightIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BriefcaseArrowRightIconLightClassic,
    "regular": BriefcaseArrowRightIconRegularClassic,
    "solid": BriefcaseArrowRightIconSolidClassic,
    "thin": BriefcaseArrowRightIconThinClassic,
  },
  "duotone": {
    "default": BriefcaseArrowRightIconDefaultDuotone,
    "light": BriefcaseArrowRightIconLightDuotone,
    "regular": BriefcaseArrowRightIconRegularDuotone,
    "thin": BriefcaseArrowRightIconThinDuotone,
  },
  "sharp": {
    "light": BriefcaseArrowRightIconLightSharp,
    "regular": BriefcaseArrowRightIconRegularSharp,
    "solid": BriefcaseArrowRightIconSolidSharp,
    "thin": BriefcaseArrowRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": BriefcaseArrowRightIconLightSharpDuotone,
    "regular": BriefcaseArrowRightIconRegularSharpDuotone,
    "solid": BriefcaseArrowRightIconSolidSharpDuotone,
    "thin": BriefcaseArrowRightIconThinSharpDuotone,
  },
};

export const BriefcaseArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
