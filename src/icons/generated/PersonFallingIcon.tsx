import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonFallingIconLight as PersonFallingIconLightClassic, PersonFallingIconRegular as PersonFallingIconRegularClassic, PersonFallingIconSolid as PersonFallingIconSolidClassic, PersonFallingIconThin as PersonFallingIconThinClassic } from "../static/classic/p.js";
import { PersonFallingIconDefault as PersonFallingIconDefaultDuotone, PersonFallingIconLight as PersonFallingIconLightDuotone, PersonFallingIconRegular as PersonFallingIconRegularDuotone, PersonFallingIconThin as PersonFallingIconThinDuotone } from "../static/duotone/p.js";
import { PersonFallingIconLight as PersonFallingIconLightSharp, PersonFallingIconRegular as PersonFallingIconRegularSharp, PersonFallingIconSolid as PersonFallingIconSolidSharp, PersonFallingIconThin as PersonFallingIconThinSharp } from "../static/sharp/p.js";
import { PersonFallingIconLight as PersonFallingIconLightSharpDuotone, PersonFallingIconRegular as PersonFallingIconRegularSharpDuotone, PersonFallingIconSolid as PersonFallingIconSolidSharpDuotone, PersonFallingIconThin as PersonFallingIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonFallingIconLightClassic,
    "regular": PersonFallingIconRegularClassic,
    "solid": PersonFallingIconSolidClassic,
    "thin": PersonFallingIconThinClassic,
  },
  "duotone": {
    "default": PersonFallingIconDefaultDuotone,
    "light": PersonFallingIconLightDuotone,
    "regular": PersonFallingIconRegularDuotone,
    "thin": PersonFallingIconThinDuotone,
  },
  "sharp": {
    "light": PersonFallingIconLightSharp,
    "regular": PersonFallingIconRegularSharp,
    "solid": PersonFallingIconSolidSharp,
    "thin": PersonFallingIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonFallingIconLightSharpDuotone,
    "regular": PersonFallingIconRegularSharpDuotone,
    "solid": PersonFallingIconSolidSharpDuotone,
    "thin": PersonFallingIconThinSharpDuotone,
  },
};

export const PersonFallingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
