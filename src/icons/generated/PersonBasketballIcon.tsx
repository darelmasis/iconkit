import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonBasketballIconLight as PersonBasketballIconLightClassic, PersonBasketballIconRegular as PersonBasketballIconRegularClassic, PersonBasketballIconSolid as PersonBasketballIconSolidClassic, PersonBasketballIconThin as PersonBasketballIconThinClassic } from "../static/classic/p.js";
import { PersonBasketballIconDefault as PersonBasketballIconDefaultDuotone, PersonBasketballIconLight as PersonBasketballIconLightDuotone, PersonBasketballIconRegular as PersonBasketballIconRegularDuotone, PersonBasketballIconThin as PersonBasketballIconThinDuotone } from "../static/duotone/p.js";
import { PersonBasketballIconLight as PersonBasketballIconLightSharp, PersonBasketballIconRegular as PersonBasketballIconRegularSharp, PersonBasketballIconSolid as PersonBasketballIconSolidSharp, PersonBasketballIconThin as PersonBasketballIconThinSharp } from "../static/sharp/p.js";
import { PersonBasketballIconLight as PersonBasketballIconLightSharpDuotone, PersonBasketballIconRegular as PersonBasketballIconRegularSharpDuotone, PersonBasketballIconSolid as PersonBasketballIconSolidSharpDuotone, PersonBasketballIconThin as PersonBasketballIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonBasketballIconLightClassic,
    "regular": PersonBasketballIconRegularClassic,
    "solid": PersonBasketballIconSolidClassic,
    "thin": PersonBasketballIconThinClassic,
  },
  "duotone": {
    "default": PersonBasketballIconDefaultDuotone,
    "light": PersonBasketballIconLightDuotone,
    "regular": PersonBasketballIconRegularDuotone,
    "thin": PersonBasketballIconThinDuotone,
  },
  "sharp": {
    "light": PersonBasketballIconLightSharp,
    "regular": PersonBasketballIconRegularSharp,
    "solid": PersonBasketballIconSolidSharp,
    "thin": PersonBasketballIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonBasketballIconLightSharpDuotone,
    "regular": PersonBasketballIconRegularSharpDuotone,
    "solid": PersonBasketballIconSolidSharpDuotone,
    "thin": PersonBasketballIconThinSharpDuotone,
  },
};

export const PersonBasketballIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
