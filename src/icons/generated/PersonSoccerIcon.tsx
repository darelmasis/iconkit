import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonSoccerIconLight as PersonSoccerIconLightClassic, PersonSoccerIconRegular as PersonSoccerIconRegularClassic, PersonSoccerIconSolid as PersonSoccerIconSolidClassic, PersonSoccerIconThin as PersonSoccerIconThinClassic } from "../static/classic/p.js";
import { PersonSoccerIconDefault as PersonSoccerIconDefaultDuotone, PersonSoccerIconLight as PersonSoccerIconLightDuotone, PersonSoccerIconRegular as PersonSoccerIconRegularDuotone, PersonSoccerIconThin as PersonSoccerIconThinDuotone } from "../static/duotone/p.js";
import { PersonSoccerIconLight as PersonSoccerIconLightSharp, PersonSoccerIconRegular as PersonSoccerIconRegularSharp, PersonSoccerIconSolid as PersonSoccerIconSolidSharp, PersonSoccerIconThin as PersonSoccerIconThinSharp } from "../static/sharp/p.js";
import { PersonSoccerIconLight as PersonSoccerIconLightSharpDuotone, PersonSoccerIconRegular as PersonSoccerIconRegularSharpDuotone, PersonSoccerIconSolid as PersonSoccerIconSolidSharpDuotone, PersonSoccerIconThin as PersonSoccerIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonSoccerIconLightClassic,
    "regular": PersonSoccerIconRegularClassic,
    "solid": PersonSoccerIconSolidClassic,
    "thin": PersonSoccerIconThinClassic,
  },
  "duotone": {
    "default": PersonSoccerIconDefaultDuotone,
    "light": PersonSoccerIconLightDuotone,
    "regular": PersonSoccerIconRegularDuotone,
    "thin": PersonSoccerIconThinDuotone,
  },
  "sharp": {
    "light": PersonSoccerIconLightSharp,
    "regular": PersonSoccerIconRegularSharp,
    "solid": PersonSoccerIconSolidSharp,
    "thin": PersonSoccerIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonSoccerIconLightSharpDuotone,
    "regular": PersonSoccerIconRegularSharpDuotone,
    "solid": PersonSoccerIconSolidSharpDuotone,
    "thin": PersonSoccerIconThinSharpDuotone,
  },
};

export const PersonSoccerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
