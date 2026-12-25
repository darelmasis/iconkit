import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonPregnantIconLight as PersonPregnantIconLightClassic, PersonPregnantIconRegular as PersonPregnantIconRegularClassic, PersonPregnantIconSolid as PersonPregnantIconSolidClassic, PersonPregnantIconThin as PersonPregnantIconThinClassic } from "../static/classic/p.js";
import { PersonPregnantIconDefault as PersonPregnantIconDefaultDuotone, PersonPregnantIconLight as PersonPregnantIconLightDuotone, PersonPregnantIconRegular as PersonPregnantIconRegularDuotone, PersonPregnantIconThin as PersonPregnantIconThinDuotone } from "../static/duotone/p.js";
import { PersonPregnantIconLight as PersonPregnantIconLightSharp, PersonPregnantIconRegular as PersonPregnantIconRegularSharp, PersonPregnantIconSolid as PersonPregnantIconSolidSharp, PersonPregnantIconThin as PersonPregnantIconThinSharp } from "../static/sharp/p.js";
import { PersonPregnantIconLight as PersonPregnantIconLightSharpDuotone, PersonPregnantIconRegular as PersonPregnantIconRegularSharpDuotone, PersonPregnantIconSolid as PersonPregnantIconSolidSharpDuotone, PersonPregnantIconThin as PersonPregnantIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonPregnantIconLightClassic,
    "regular": PersonPregnantIconRegularClassic,
    "solid": PersonPregnantIconSolidClassic,
    "thin": PersonPregnantIconThinClassic,
  },
  "duotone": {
    "default": PersonPregnantIconDefaultDuotone,
    "light": PersonPregnantIconLightDuotone,
    "regular": PersonPregnantIconRegularDuotone,
    "thin": PersonPregnantIconThinDuotone,
  },
  "sharp": {
    "light": PersonPregnantIconLightSharp,
    "regular": PersonPregnantIconRegularSharp,
    "solid": PersonPregnantIconSolidSharp,
    "thin": PersonPregnantIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonPregnantIconLightSharpDuotone,
    "regular": PersonPregnantIconRegularSharpDuotone,
    "solid": PersonPregnantIconSolidSharpDuotone,
    "thin": PersonPregnantIconThinSharpDuotone,
  },
};

export const PersonPregnantIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
