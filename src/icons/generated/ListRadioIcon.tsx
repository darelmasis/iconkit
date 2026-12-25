import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ListRadioIconLight as ListRadioIconLightClassic, ListRadioIconRegular as ListRadioIconRegularClassic, ListRadioIconSolid as ListRadioIconSolidClassic, ListRadioIconThin as ListRadioIconThinClassic } from "../static/classic/l.js";
import { ListRadioIconDefault as ListRadioIconDefaultDuotone, ListRadioIconLight as ListRadioIconLightDuotone, ListRadioIconRegular as ListRadioIconRegularDuotone, ListRadioIconThin as ListRadioIconThinDuotone } from "../static/duotone/l.js";
import { ListRadioIconLight as ListRadioIconLightSharp, ListRadioIconRegular as ListRadioIconRegularSharp, ListRadioIconSolid as ListRadioIconSolidSharp, ListRadioIconThin as ListRadioIconThinSharp } from "../static/sharp/l.js";
import { ListRadioIconLight as ListRadioIconLightSharpDuotone, ListRadioIconRegular as ListRadioIconRegularSharpDuotone, ListRadioIconSolid as ListRadioIconSolidSharpDuotone, ListRadioIconThin as ListRadioIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ListRadioIconLightClassic,
    "regular": ListRadioIconRegularClassic,
    "solid": ListRadioIconSolidClassic,
    "thin": ListRadioIconThinClassic,
  },
  "duotone": {
    "default": ListRadioIconDefaultDuotone,
    "light": ListRadioIconLightDuotone,
    "regular": ListRadioIconRegularDuotone,
    "thin": ListRadioIconThinDuotone,
  },
  "sharp": {
    "light": ListRadioIconLightSharp,
    "regular": ListRadioIconRegularSharp,
    "solid": ListRadioIconSolidSharp,
    "thin": ListRadioIconThinSharp,
  },
  "sharp-duotone": {
    "light": ListRadioIconLightSharpDuotone,
    "regular": ListRadioIconRegularSharpDuotone,
    "solid": ListRadioIconSolidSharpDuotone,
    "thin": ListRadioIconThinSharpDuotone,
  },
};

export const ListRadioIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
