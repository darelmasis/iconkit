import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonHarassingIconLight as PersonHarassingIconLightClassic, PersonHarassingIconRegular as PersonHarassingIconRegularClassic, PersonHarassingIconSolid as PersonHarassingIconSolidClassic, PersonHarassingIconThin as PersonHarassingIconThinClassic } from "../static/classic/p.js";
import { PersonHarassingIconDefault as PersonHarassingIconDefaultDuotone, PersonHarassingIconLight as PersonHarassingIconLightDuotone, PersonHarassingIconRegular as PersonHarassingIconRegularDuotone, PersonHarassingIconThin as PersonHarassingIconThinDuotone } from "../static/duotone/p.js";
import { PersonHarassingIconLight as PersonHarassingIconLightSharp, PersonHarassingIconRegular as PersonHarassingIconRegularSharp, PersonHarassingIconSolid as PersonHarassingIconSolidSharp, PersonHarassingIconThin as PersonHarassingIconThinSharp } from "../static/sharp/p.js";
import { PersonHarassingIconLight as PersonHarassingIconLightSharpDuotone, PersonHarassingIconRegular as PersonHarassingIconRegularSharpDuotone, PersonHarassingIconSolid as PersonHarassingIconSolidSharpDuotone, PersonHarassingIconThin as PersonHarassingIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonHarassingIconLightClassic,
    "regular": PersonHarassingIconRegularClassic,
    "solid": PersonHarassingIconSolidClassic,
    "thin": PersonHarassingIconThinClassic,
  },
  "duotone": {
    "default": PersonHarassingIconDefaultDuotone,
    "light": PersonHarassingIconLightDuotone,
    "regular": PersonHarassingIconRegularDuotone,
    "thin": PersonHarassingIconThinDuotone,
  },
  "sharp": {
    "light": PersonHarassingIconLightSharp,
    "regular": PersonHarassingIconRegularSharp,
    "solid": PersonHarassingIconSolidSharp,
    "thin": PersonHarassingIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonHarassingIconLightSharpDuotone,
    "regular": PersonHarassingIconRegularSharpDuotone,
    "solid": PersonHarassingIconSolidSharpDuotone,
    "thin": PersonHarassingIconThinSharpDuotone,
  },
};

export const PersonHarassingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
