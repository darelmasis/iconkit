import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ListCheckIconLight as ListCheckIconLightClassic, ListCheckIconRegular as ListCheckIconRegularClassic, ListCheckIconSolid as ListCheckIconSolidClassic, ListCheckIconThin as ListCheckIconThinClassic } from "../static/classic/l.js";
import { ListCheckIconDefault as ListCheckIconDefaultDuotone, ListCheckIconLight as ListCheckIconLightDuotone, ListCheckIconRegular as ListCheckIconRegularDuotone, ListCheckIconThin as ListCheckIconThinDuotone } from "../static/duotone/l.js";
import { ListCheckIconLight as ListCheckIconLightSharp, ListCheckIconRegular as ListCheckIconRegularSharp, ListCheckIconSolid as ListCheckIconSolidSharp, ListCheckIconThin as ListCheckIconThinSharp } from "../static/sharp/l.js";
import { ListCheckIconLight as ListCheckIconLightSharpDuotone, ListCheckIconRegular as ListCheckIconRegularSharpDuotone, ListCheckIconSolid as ListCheckIconSolidSharpDuotone, ListCheckIconThin as ListCheckIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ListCheckIconLightClassic,
    "regular": ListCheckIconRegularClassic,
    "solid": ListCheckIconSolidClassic,
    "thin": ListCheckIconThinClassic,
  },
  "duotone": {
    "default": ListCheckIconDefaultDuotone,
    "light": ListCheckIconLightDuotone,
    "regular": ListCheckIconRegularDuotone,
    "thin": ListCheckIconThinDuotone,
  },
  "sharp": {
    "light": ListCheckIconLightSharp,
    "regular": ListCheckIconRegularSharp,
    "solid": ListCheckIconSolidSharp,
    "thin": ListCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": ListCheckIconLightSharpDuotone,
    "regular": ListCheckIconRegularSharpDuotone,
    "solid": ListCheckIconSolidSharpDuotone,
    "thin": ListCheckIconThinSharpDuotone,
  },
};

export const ListCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
