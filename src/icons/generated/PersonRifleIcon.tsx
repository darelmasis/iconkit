import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonRifleIconLight as PersonRifleIconLightClassic, PersonRifleIconRegular as PersonRifleIconRegularClassic, PersonRifleIconSolid as PersonRifleIconSolidClassic, PersonRifleIconThin as PersonRifleIconThinClassic } from "../static/classic/p.js";
import { PersonRifleIconDefault as PersonRifleIconDefaultDuotone, PersonRifleIconLight as PersonRifleIconLightDuotone, PersonRifleIconRegular as PersonRifleIconRegularDuotone, PersonRifleIconThin as PersonRifleIconThinDuotone } from "../static/duotone/p.js";
import { PersonRifleIconLight as PersonRifleIconLightSharp, PersonRifleIconRegular as PersonRifleIconRegularSharp, PersonRifleIconSolid as PersonRifleIconSolidSharp, PersonRifleIconThin as PersonRifleIconThinSharp } from "../static/sharp/p.js";
import { PersonRifleIconLight as PersonRifleIconLightSharpDuotone, PersonRifleIconRegular as PersonRifleIconRegularSharpDuotone, PersonRifleIconSolid as PersonRifleIconSolidSharpDuotone, PersonRifleIconThin as PersonRifleIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonRifleIconLightClassic,
    "regular": PersonRifleIconRegularClassic,
    "solid": PersonRifleIconSolidClassic,
    "thin": PersonRifleIconThinClassic,
  },
  "duotone": {
    "default": PersonRifleIconDefaultDuotone,
    "light": PersonRifleIconLightDuotone,
    "regular": PersonRifleIconRegularDuotone,
    "thin": PersonRifleIconThinDuotone,
  },
  "sharp": {
    "light": PersonRifleIconLightSharp,
    "regular": PersonRifleIconRegularSharp,
    "solid": PersonRifleIconSolidSharp,
    "thin": PersonRifleIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonRifleIconLightSharpDuotone,
    "regular": PersonRifleIconRegularSharpDuotone,
    "solid": PersonRifleIconSolidSharpDuotone,
    "thin": PersonRifleIconThinSharpDuotone,
  },
};

export const PersonRifleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
