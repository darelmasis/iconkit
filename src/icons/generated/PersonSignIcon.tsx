import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonSignIconLight as PersonSignIconLightClassic, PersonSignIconRegular as PersonSignIconRegularClassic, PersonSignIconSolid as PersonSignIconSolidClassic, PersonSignIconThin as PersonSignIconThinClassic } from "../static/classic/p.js";
import { PersonSignIconDefault as PersonSignIconDefaultDuotone, PersonSignIconLight as PersonSignIconLightDuotone, PersonSignIconRegular as PersonSignIconRegularDuotone, PersonSignIconThin as PersonSignIconThinDuotone } from "../static/duotone/p.js";
import { PersonSignIconLight as PersonSignIconLightSharp, PersonSignIconRegular as PersonSignIconRegularSharp, PersonSignIconSolid as PersonSignIconSolidSharp, PersonSignIconThin as PersonSignIconThinSharp } from "../static/sharp/p.js";
import { PersonSignIconLight as PersonSignIconLightSharpDuotone, PersonSignIconRegular as PersonSignIconRegularSharpDuotone, PersonSignIconSolid as PersonSignIconSolidSharpDuotone, PersonSignIconThin as PersonSignIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonSignIconLightClassic,
    "regular": PersonSignIconRegularClassic,
    "solid": PersonSignIconSolidClassic,
    "thin": PersonSignIconThinClassic,
  },
  "duotone": {
    "default": PersonSignIconDefaultDuotone,
    "light": PersonSignIconLightDuotone,
    "regular": PersonSignIconRegularDuotone,
    "thin": PersonSignIconThinDuotone,
  },
  "sharp": {
    "light": PersonSignIconLightSharp,
    "regular": PersonSignIconRegularSharp,
    "solid": PersonSignIconSolidSharp,
    "thin": PersonSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonSignIconLightSharpDuotone,
    "regular": PersonSignIconRegularSharpDuotone,
    "solid": PersonSignIconSolidSharpDuotone,
    "thin": PersonSignIconThinSharpDuotone,
  },
};

export const PersonSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
