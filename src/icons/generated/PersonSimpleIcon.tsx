import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonSimpleIconLight as PersonSimpleIconLightClassic, PersonSimpleIconRegular as PersonSimpleIconRegularClassic, PersonSimpleIconSolid as PersonSimpleIconSolidClassic, PersonSimpleIconThin as PersonSimpleIconThinClassic } from "../static/classic/p.js";
import { PersonSimpleIconDefault as PersonSimpleIconDefaultDuotone, PersonSimpleIconLight as PersonSimpleIconLightDuotone, PersonSimpleIconRegular as PersonSimpleIconRegularDuotone, PersonSimpleIconThin as PersonSimpleIconThinDuotone } from "../static/duotone/p.js";
import { PersonSimpleIconLight as PersonSimpleIconLightSharp, PersonSimpleIconRegular as PersonSimpleIconRegularSharp, PersonSimpleIconSolid as PersonSimpleIconSolidSharp, PersonSimpleIconThin as PersonSimpleIconThinSharp } from "../static/sharp/p.js";
import { PersonSimpleIconLight as PersonSimpleIconLightSharpDuotone, PersonSimpleIconRegular as PersonSimpleIconRegularSharpDuotone, PersonSimpleIconSolid as PersonSimpleIconSolidSharpDuotone, PersonSimpleIconThin as PersonSimpleIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonSimpleIconLightClassic,
    "regular": PersonSimpleIconRegularClassic,
    "solid": PersonSimpleIconSolidClassic,
    "thin": PersonSimpleIconThinClassic,
  },
  "duotone": {
    "default": PersonSimpleIconDefaultDuotone,
    "light": PersonSimpleIconLightDuotone,
    "regular": PersonSimpleIconRegularDuotone,
    "thin": PersonSimpleIconThinDuotone,
  },
  "sharp": {
    "light": PersonSimpleIconLightSharp,
    "regular": PersonSimpleIconRegularSharp,
    "solid": PersonSimpleIconSolidSharp,
    "thin": PersonSimpleIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonSimpleIconLightSharpDuotone,
    "regular": PersonSimpleIconRegularSharpDuotone,
    "solid": PersonSimpleIconSolidSharpDuotone,
    "thin": PersonSimpleIconThinSharpDuotone,
  },
};

export const PersonSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
