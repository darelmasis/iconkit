import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonArrowDownToLineIconLight as PersonArrowDownToLineIconLightClassic, PersonArrowDownToLineIconRegular as PersonArrowDownToLineIconRegularClassic, PersonArrowDownToLineIconSolid as PersonArrowDownToLineIconSolidClassic, PersonArrowDownToLineIconThin as PersonArrowDownToLineIconThinClassic } from "../static/classic/p.js";
import { PersonArrowDownToLineIconDefault as PersonArrowDownToLineIconDefaultDuotone, PersonArrowDownToLineIconLight as PersonArrowDownToLineIconLightDuotone, PersonArrowDownToLineIconRegular as PersonArrowDownToLineIconRegularDuotone, PersonArrowDownToLineIconThin as PersonArrowDownToLineIconThinDuotone } from "../static/duotone/p.js";
import { PersonArrowDownToLineIconLight as PersonArrowDownToLineIconLightSharp, PersonArrowDownToLineIconRegular as PersonArrowDownToLineIconRegularSharp, PersonArrowDownToLineIconSolid as PersonArrowDownToLineIconSolidSharp, PersonArrowDownToLineIconThin as PersonArrowDownToLineIconThinSharp } from "../static/sharp/p.js";
import { PersonArrowDownToLineIconLight as PersonArrowDownToLineIconLightSharpDuotone, PersonArrowDownToLineIconRegular as PersonArrowDownToLineIconRegularSharpDuotone, PersonArrowDownToLineIconSolid as PersonArrowDownToLineIconSolidSharpDuotone, PersonArrowDownToLineIconThin as PersonArrowDownToLineIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonArrowDownToLineIconLightClassic,
    "regular": PersonArrowDownToLineIconRegularClassic,
    "solid": PersonArrowDownToLineIconSolidClassic,
    "thin": PersonArrowDownToLineIconThinClassic,
  },
  "duotone": {
    "default": PersonArrowDownToLineIconDefaultDuotone,
    "light": PersonArrowDownToLineIconLightDuotone,
    "regular": PersonArrowDownToLineIconRegularDuotone,
    "thin": PersonArrowDownToLineIconThinDuotone,
  },
  "sharp": {
    "light": PersonArrowDownToLineIconLightSharp,
    "regular": PersonArrowDownToLineIconRegularSharp,
    "solid": PersonArrowDownToLineIconSolidSharp,
    "thin": PersonArrowDownToLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonArrowDownToLineIconLightSharpDuotone,
    "regular": PersonArrowDownToLineIconRegularSharpDuotone,
    "solid": PersonArrowDownToLineIconSolidSharpDuotone,
    "thin": PersonArrowDownToLineIconThinSharpDuotone,
  },
};

export const PersonArrowDownToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
