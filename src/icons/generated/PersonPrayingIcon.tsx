import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonPrayingIconLight as PersonPrayingIconLightClassic, PersonPrayingIconRegular as PersonPrayingIconRegularClassic, PersonPrayingIconSolid as PersonPrayingIconSolidClassic, PersonPrayingIconThin as PersonPrayingIconThinClassic } from "../static/classic/p.js";
import { PersonPrayingIconDefault as PersonPrayingIconDefaultDuotone, PersonPrayingIconLight as PersonPrayingIconLightDuotone, PersonPrayingIconRegular as PersonPrayingIconRegularDuotone, PersonPrayingIconThin as PersonPrayingIconThinDuotone } from "../static/duotone/p.js";
import { PersonPrayingIconLight as PersonPrayingIconLightSharp, PersonPrayingIconRegular as PersonPrayingIconRegularSharp, PersonPrayingIconSolid as PersonPrayingIconSolidSharp, PersonPrayingIconThin as PersonPrayingIconThinSharp } from "../static/sharp/p.js";
import { PersonPrayingIconLight as PersonPrayingIconLightSharpDuotone, PersonPrayingIconRegular as PersonPrayingIconRegularSharpDuotone, PersonPrayingIconSolid as PersonPrayingIconSolidSharpDuotone, PersonPrayingIconThin as PersonPrayingIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonPrayingIconLightClassic,
    "regular": PersonPrayingIconRegularClassic,
    "solid": PersonPrayingIconSolidClassic,
    "thin": PersonPrayingIconThinClassic,
  },
  "duotone": {
    "default": PersonPrayingIconDefaultDuotone,
    "light": PersonPrayingIconLightDuotone,
    "regular": PersonPrayingIconRegularDuotone,
    "thin": PersonPrayingIconThinDuotone,
  },
  "sharp": {
    "light": PersonPrayingIconLightSharp,
    "regular": PersonPrayingIconRegularSharp,
    "solid": PersonPrayingIconSolidSharp,
    "thin": PersonPrayingIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonPrayingIconLightSharpDuotone,
    "regular": PersonPrayingIconRegularSharpDuotone,
    "solid": PersonPrayingIconSolidSharpDuotone,
    "thin": PersonPrayingIconThinSharpDuotone,
  },
};

export const PersonPrayingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
