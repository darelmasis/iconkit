import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonFairyIconLight as PersonFairyIconLightClassic, PersonFairyIconRegular as PersonFairyIconRegularClassic, PersonFairyIconSolid as PersonFairyIconSolidClassic, PersonFairyIconThin as PersonFairyIconThinClassic } from "../static/classic/p.js";
import { PersonFairyIconDefault as PersonFairyIconDefaultDuotone, PersonFairyIconLight as PersonFairyIconLightDuotone, PersonFairyIconRegular as PersonFairyIconRegularDuotone, PersonFairyIconThin as PersonFairyIconThinDuotone } from "../static/duotone/p.js";
import { PersonFairyIconLight as PersonFairyIconLightSharp, PersonFairyIconRegular as PersonFairyIconRegularSharp, PersonFairyIconSolid as PersonFairyIconSolidSharp, PersonFairyIconThin as PersonFairyIconThinSharp } from "../static/sharp/p.js";
import { PersonFairyIconLight as PersonFairyIconLightSharpDuotone, PersonFairyIconRegular as PersonFairyIconRegularSharpDuotone, PersonFairyIconSolid as PersonFairyIconSolidSharpDuotone, PersonFairyIconThin as PersonFairyIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonFairyIconLightClassic,
    "regular": PersonFairyIconRegularClassic,
    "solid": PersonFairyIconSolidClassic,
    "thin": PersonFairyIconThinClassic,
  },
  "duotone": {
    "default": PersonFairyIconDefaultDuotone,
    "light": PersonFairyIconLightDuotone,
    "regular": PersonFairyIconRegularDuotone,
    "thin": PersonFairyIconThinDuotone,
  },
  "sharp": {
    "light": PersonFairyIconLightSharp,
    "regular": PersonFairyIconRegularSharp,
    "solid": PersonFairyIconSolidSharp,
    "thin": PersonFairyIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonFairyIconLightSharpDuotone,
    "regular": PersonFairyIconRegularSharpDuotone,
    "solid": PersonFairyIconSolidSharpDuotone,
    "thin": PersonFairyIconThinSharpDuotone,
  },
};

export const PersonFairyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
