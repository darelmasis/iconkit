import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonMeditatingIconLight as PersonMeditatingIconLightClassic, PersonMeditatingIconRegular as PersonMeditatingIconRegularClassic, PersonMeditatingIconSolid as PersonMeditatingIconSolidClassic, PersonMeditatingIconThin as PersonMeditatingIconThinClassic } from "../static/classic/p.js";
import { PersonMeditatingIconDefault as PersonMeditatingIconDefaultDuotone, PersonMeditatingIconLight as PersonMeditatingIconLightDuotone, PersonMeditatingIconRegular as PersonMeditatingIconRegularDuotone, PersonMeditatingIconThin as PersonMeditatingIconThinDuotone } from "../static/duotone/p.js";
import { PersonMeditatingIconLight as PersonMeditatingIconLightSharp, PersonMeditatingIconRegular as PersonMeditatingIconRegularSharp, PersonMeditatingIconSolid as PersonMeditatingIconSolidSharp, PersonMeditatingIconThin as PersonMeditatingIconThinSharp } from "../static/sharp/p.js";
import { PersonMeditatingIconLight as PersonMeditatingIconLightSharpDuotone, PersonMeditatingIconRegular as PersonMeditatingIconRegularSharpDuotone, PersonMeditatingIconSolid as PersonMeditatingIconSolidSharpDuotone, PersonMeditatingIconThin as PersonMeditatingIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonMeditatingIconLightClassic,
    "regular": PersonMeditatingIconRegularClassic,
    "solid": PersonMeditatingIconSolidClassic,
    "thin": PersonMeditatingIconThinClassic,
  },
  "duotone": {
    "default": PersonMeditatingIconDefaultDuotone,
    "light": PersonMeditatingIconLightDuotone,
    "regular": PersonMeditatingIconRegularDuotone,
    "thin": PersonMeditatingIconThinDuotone,
  },
  "sharp": {
    "light": PersonMeditatingIconLightSharp,
    "regular": PersonMeditatingIconRegularSharp,
    "solid": PersonMeditatingIconSolidSharp,
    "thin": PersonMeditatingIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonMeditatingIconLightSharpDuotone,
    "regular": PersonMeditatingIconRegularSharpDuotone,
    "solid": PersonMeditatingIconSolidSharpDuotone,
    "thin": PersonMeditatingIconThinSharpDuotone,
  },
};

export const PersonMeditatingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
