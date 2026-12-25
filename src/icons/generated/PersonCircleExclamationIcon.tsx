import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonCircleExclamationIconLight as PersonCircleExclamationIconLightClassic, PersonCircleExclamationIconRegular as PersonCircleExclamationIconRegularClassic, PersonCircleExclamationIconSolid as PersonCircleExclamationIconSolidClassic, PersonCircleExclamationIconThin as PersonCircleExclamationIconThinClassic } from "../static/classic/p.js";
import { PersonCircleExclamationIconDefault as PersonCircleExclamationIconDefaultDuotone, PersonCircleExclamationIconLight as PersonCircleExclamationIconLightDuotone, PersonCircleExclamationIconRegular as PersonCircleExclamationIconRegularDuotone, PersonCircleExclamationIconThin as PersonCircleExclamationIconThinDuotone } from "../static/duotone/p.js";
import { PersonCircleExclamationIconLight as PersonCircleExclamationIconLightSharp, PersonCircleExclamationIconRegular as PersonCircleExclamationIconRegularSharp, PersonCircleExclamationIconSolid as PersonCircleExclamationIconSolidSharp, PersonCircleExclamationIconThin as PersonCircleExclamationIconThinSharp } from "../static/sharp/p.js";
import { PersonCircleExclamationIconLight as PersonCircleExclamationIconLightSharpDuotone, PersonCircleExclamationIconRegular as PersonCircleExclamationIconRegularSharpDuotone, PersonCircleExclamationIconSolid as PersonCircleExclamationIconSolidSharpDuotone, PersonCircleExclamationIconThin as PersonCircleExclamationIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonCircleExclamationIconLightClassic,
    "regular": PersonCircleExclamationIconRegularClassic,
    "solid": PersonCircleExclamationIconSolidClassic,
    "thin": PersonCircleExclamationIconThinClassic,
  },
  "duotone": {
    "default": PersonCircleExclamationIconDefaultDuotone,
    "light": PersonCircleExclamationIconLightDuotone,
    "regular": PersonCircleExclamationIconRegularDuotone,
    "thin": PersonCircleExclamationIconThinDuotone,
  },
  "sharp": {
    "light": PersonCircleExclamationIconLightSharp,
    "regular": PersonCircleExclamationIconRegularSharp,
    "solid": PersonCircleExclamationIconSolidSharp,
    "thin": PersonCircleExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonCircleExclamationIconLightSharpDuotone,
    "regular": PersonCircleExclamationIconRegularSharpDuotone,
    "solid": PersonCircleExclamationIconSolidSharpDuotone,
    "thin": PersonCircleExclamationIconThinSharpDuotone,
  },
};

export const PersonCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
