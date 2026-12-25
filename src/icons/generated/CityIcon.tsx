import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CityIconLight as CityIconLightClassic, CityIconRegular as CityIconRegularClassic, CityIconSolid as CityIconSolidClassic, CityIconThin as CityIconThinClassic } from "../static/classic/c.js";
import { CityIconDefault as CityIconDefaultDuotone, CityIconLight as CityIconLightDuotone, CityIconRegular as CityIconRegularDuotone, CityIconThin as CityIconThinDuotone } from "../static/duotone/c.js";
import { CityIconDuoRegular as CityIconDuoRegularJelly, CityIconFillRegular as CityIconFillRegularJelly, CityIconRegular as CityIconRegularJelly } from "../static/jelly/c.js";
import { CityIconDuoSolid as CityIconDuoSolidNotdog, CityIconSolid as CityIconSolidNotdog } from "../static/notdog/c.js";
import { CityIconLight as CityIconLightSharp, CityIconRegular as CityIconRegularSharp, CityIconSolid as CityIconSolidSharp, CityIconThin as CityIconThinSharp } from "../static/sharp/c.js";
import { CityIconLight as CityIconLightSharpDuotone, CityIconRegular as CityIconRegularSharpDuotone, CityIconSolid as CityIconSolidSharpDuotone, CityIconThin as CityIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CityIconDuoRegular as CityIconDuoRegularSlab, CityIconPressDuoRegular as CityIconPressDuoRegularSlab, CityIconPressRegular as CityIconPressRegularSlab, CityIconRegular as CityIconRegularSlab } from "../static/slab/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CityIconLightClassic,
    "regular": CityIconRegularClassic,
    "solid": CityIconSolidClassic,
    "thin": CityIconThinClassic,
  },
  "duotone": {
    "default": CityIconDefaultDuotone,
    "light": CityIconLightDuotone,
    "regular": CityIconRegularDuotone,
    "thin": CityIconThinDuotone,
  },
  "jelly": {
    "duo-regular": CityIconDuoRegularJelly,
    "fill-regular": CityIconFillRegularJelly,
    "regular": CityIconRegularJelly,
  },
  "notdog": {
    "duo-solid": CityIconDuoSolidNotdog,
    "solid": CityIconSolidNotdog,
  },
  "sharp": {
    "light": CityIconLightSharp,
    "regular": CityIconRegularSharp,
    "solid": CityIconSolidSharp,
    "thin": CityIconThinSharp,
  },
  "sharp-duotone": {
    "light": CityIconLightSharpDuotone,
    "regular": CityIconRegularSharpDuotone,
    "solid": CityIconSolidSharpDuotone,
    "thin": CityIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": CityIconDuoRegularSlab,
    "press-duo-regular": CityIconPressDuoRegularSlab,
    "press-regular": CityIconPressRegularSlab,
    "regular": CityIconRegularSlab,
  },
};

export const CityIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
