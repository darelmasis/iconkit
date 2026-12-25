import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonSkiingNordicIconLight as PersonSkiingNordicIconLightClassic, PersonSkiingNordicIconRegular as PersonSkiingNordicIconRegularClassic, PersonSkiingNordicIconSolid as PersonSkiingNordicIconSolidClassic, PersonSkiingNordicIconThin as PersonSkiingNordicIconThinClassic } from "../static/classic/p.js";
import { PersonSkiingNordicIconDefault as PersonSkiingNordicIconDefaultDuotone, PersonSkiingNordicIconLight as PersonSkiingNordicIconLightDuotone, PersonSkiingNordicIconRegular as PersonSkiingNordicIconRegularDuotone, PersonSkiingNordicIconThin as PersonSkiingNordicIconThinDuotone } from "../static/duotone/p.js";
import { PersonSkiingNordicIconLight as PersonSkiingNordicIconLightSharp, PersonSkiingNordicIconRegular as PersonSkiingNordicIconRegularSharp, PersonSkiingNordicIconSolid as PersonSkiingNordicIconSolidSharp, PersonSkiingNordicIconThin as PersonSkiingNordicIconThinSharp } from "../static/sharp/p.js";
import { PersonSkiingNordicIconLight as PersonSkiingNordicIconLightSharpDuotone, PersonSkiingNordicIconRegular as PersonSkiingNordicIconRegularSharpDuotone, PersonSkiingNordicIconSolid as PersonSkiingNordicIconSolidSharpDuotone, PersonSkiingNordicIconThin as PersonSkiingNordicIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonSkiingNordicIconLightClassic,
    "regular": PersonSkiingNordicIconRegularClassic,
    "solid": PersonSkiingNordicIconSolidClassic,
    "thin": PersonSkiingNordicIconThinClassic,
  },
  "duotone": {
    "default": PersonSkiingNordicIconDefaultDuotone,
    "light": PersonSkiingNordicIconLightDuotone,
    "regular": PersonSkiingNordicIconRegularDuotone,
    "thin": PersonSkiingNordicIconThinDuotone,
  },
  "sharp": {
    "light": PersonSkiingNordicIconLightSharp,
    "regular": PersonSkiingNordicIconRegularSharp,
    "solid": PersonSkiingNordicIconSolidSharp,
    "thin": PersonSkiingNordicIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonSkiingNordicIconLightSharpDuotone,
    "regular": PersonSkiingNordicIconRegularSharpDuotone,
    "solid": PersonSkiingNordicIconSolidSharpDuotone,
    "thin": PersonSkiingNordicIconThinSharpDuotone,
  },
};

export const PersonSkiingNordicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
