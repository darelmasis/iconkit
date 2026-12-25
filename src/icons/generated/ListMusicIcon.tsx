import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ListMusicIconLight as ListMusicIconLightClassic, ListMusicIconRegular as ListMusicIconRegularClassic, ListMusicIconSolid as ListMusicIconSolidClassic, ListMusicIconThin as ListMusicIconThinClassic } from "../static/classic/l.js";
import { ListMusicIconDefault as ListMusicIconDefaultDuotone, ListMusicIconLight as ListMusicIconLightDuotone, ListMusicIconRegular as ListMusicIconRegularDuotone, ListMusicIconThin as ListMusicIconThinDuotone } from "../static/duotone/l.js";
import { ListMusicIconLight as ListMusicIconLightSharp, ListMusicIconRegular as ListMusicIconRegularSharp, ListMusicIconSolid as ListMusicIconSolidSharp, ListMusicIconThin as ListMusicIconThinSharp } from "../static/sharp/l.js";
import { ListMusicIconLight as ListMusicIconLightSharpDuotone, ListMusicIconRegular as ListMusicIconRegularSharpDuotone, ListMusicIconSolid as ListMusicIconSolidSharpDuotone, ListMusicIconThin as ListMusicIconThinSharpDuotone } from "../static/sharp-duotone/l.js";
import { ListMusicIconDuoSemibold as ListMusicIconDuoSemiboldUtility, ListMusicIconFillSemibold as ListMusicIconFillSemiboldUtility, ListMusicIconSemibold as ListMusicIconSemiboldUtility } from "../static/utility/l.js";
import { ListMusicIconSemibold as ListMusicIconSemiboldWhiteboard } from "../static/whiteboard/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ListMusicIconLightClassic,
    "regular": ListMusicIconRegularClassic,
    "solid": ListMusicIconSolidClassic,
    "thin": ListMusicIconThinClassic,
  },
  "duotone": {
    "default": ListMusicIconDefaultDuotone,
    "light": ListMusicIconLightDuotone,
    "regular": ListMusicIconRegularDuotone,
    "thin": ListMusicIconThinDuotone,
  },
  "sharp": {
    "light": ListMusicIconLightSharp,
    "regular": ListMusicIconRegularSharp,
    "solid": ListMusicIconSolidSharp,
    "thin": ListMusicIconThinSharp,
  },
  "sharp-duotone": {
    "light": ListMusicIconLightSharpDuotone,
    "regular": ListMusicIconRegularSharpDuotone,
    "solid": ListMusicIconSolidSharpDuotone,
    "thin": ListMusicIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": ListMusicIconDuoSemiboldUtility,
    "fill-semibold": ListMusicIconFillSemiboldUtility,
    "semibold": ListMusicIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": ListMusicIconSemiboldWhiteboard,
  },
};

export const ListMusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
