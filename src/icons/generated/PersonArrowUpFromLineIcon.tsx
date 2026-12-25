import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonArrowUpFromLineIconLight as PersonArrowUpFromLineIconLightClassic, PersonArrowUpFromLineIconRegular as PersonArrowUpFromLineIconRegularClassic, PersonArrowUpFromLineIconSolid as PersonArrowUpFromLineIconSolidClassic, PersonArrowUpFromLineIconThin as PersonArrowUpFromLineIconThinClassic } from "../static/classic/p.js";
import { PersonArrowUpFromLineIconDefault as PersonArrowUpFromLineIconDefaultDuotone, PersonArrowUpFromLineIconLight as PersonArrowUpFromLineIconLightDuotone, PersonArrowUpFromLineIconRegular as PersonArrowUpFromLineIconRegularDuotone, PersonArrowUpFromLineIconThin as PersonArrowUpFromLineIconThinDuotone } from "../static/duotone/p.js";
import { PersonArrowUpFromLineIconLight as PersonArrowUpFromLineIconLightSharp, PersonArrowUpFromLineIconRegular as PersonArrowUpFromLineIconRegularSharp, PersonArrowUpFromLineIconSolid as PersonArrowUpFromLineIconSolidSharp, PersonArrowUpFromLineIconThin as PersonArrowUpFromLineIconThinSharp } from "../static/sharp/p.js";
import { PersonArrowUpFromLineIconLight as PersonArrowUpFromLineIconLightSharpDuotone, PersonArrowUpFromLineIconRegular as PersonArrowUpFromLineIconRegularSharpDuotone, PersonArrowUpFromLineIconSolid as PersonArrowUpFromLineIconSolidSharpDuotone, PersonArrowUpFromLineIconThin as PersonArrowUpFromLineIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonArrowUpFromLineIconLightClassic,
    "regular": PersonArrowUpFromLineIconRegularClassic,
    "solid": PersonArrowUpFromLineIconSolidClassic,
    "thin": PersonArrowUpFromLineIconThinClassic,
  },
  "duotone": {
    "default": PersonArrowUpFromLineIconDefaultDuotone,
    "light": PersonArrowUpFromLineIconLightDuotone,
    "regular": PersonArrowUpFromLineIconRegularDuotone,
    "thin": PersonArrowUpFromLineIconThinDuotone,
  },
  "sharp": {
    "light": PersonArrowUpFromLineIconLightSharp,
    "regular": PersonArrowUpFromLineIconRegularSharp,
    "solid": PersonArrowUpFromLineIconSolidSharp,
    "thin": PersonArrowUpFromLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonArrowUpFromLineIconLightSharpDuotone,
    "regular": PersonArrowUpFromLineIconRegularSharpDuotone,
    "solid": PersonArrowUpFromLineIconSolidSharpDuotone,
    "thin": PersonArrowUpFromLineIconThinSharpDuotone,
  },
};

export const PersonArrowUpFromLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
