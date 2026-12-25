import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonRaysIconLight as PersonRaysIconLightClassic, PersonRaysIconRegular as PersonRaysIconRegularClassic, PersonRaysIconSolid as PersonRaysIconSolidClassic, PersonRaysIconThin as PersonRaysIconThinClassic } from "../static/classic/p.js";
import { PersonRaysIconDefault as PersonRaysIconDefaultDuotone, PersonRaysIconLight as PersonRaysIconLightDuotone, PersonRaysIconRegular as PersonRaysIconRegularDuotone, PersonRaysIconThin as PersonRaysIconThinDuotone } from "../static/duotone/p.js";
import { PersonRaysIconLight as PersonRaysIconLightSharp, PersonRaysIconRegular as PersonRaysIconRegularSharp, PersonRaysIconSolid as PersonRaysIconSolidSharp, PersonRaysIconThin as PersonRaysIconThinSharp } from "../static/sharp/p.js";
import { PersonRaysIconLight as PersonRaysIconLightSharpDuotone, PersonRaysIconRegular as PersonRaysIconRegularSharpDuotone, PersonRaysIconSolid as PersonRaysIconSolidSharpDuotone, PersonRaysIconThin as PersonRaysIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonRaysIconLightClassic,
    "regular": PersonRaysIconRegularClassic,
    "solid": PersonRaysIconSolidClassic,
    "thin": PersonRaysIconThinClassic,
  },
  "duotone": {
    "default": PersonRaysIconDefaultDuotone,
    "light": PersonRaysIconLightDuotone,
    "regular": PersonRaysIconRegularDuotone,
    "thin": PersonRaysIconThinDuotone,
  },
  "sharp": {
    "light": PersonRaysIconLightSharp,
    "regular": PersonRaysIconRegularSharp,
    "solid": PersonRaysIconSolidSharp,
    "thin": PersonRaysIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonRaysIconLightSharpDuotone,
    "regular": PersonRaysIconRegularSharpDuotone,
    "solid": PersonRaysIconSolidSharpDuotone,
    "thin": PersonRaysIconThinSharpDuotone,
  },
};

export const PersonRaysIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
